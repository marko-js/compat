import assert from "assert/strict";
import fs from "fs";
import { createRequire } from "module";
import path from "path";
import type { Writable } from "stream";

import * as compiler from "@marko/compiler";
import type { Diagnostic } from "@marko/compiler/babel-utils";
import { Compiler } from "@marko/compiler/core";
import register from "@marko/compiler/register";
import {
  type BoundFunctions,
  type queries,
  within,
} from "@testing-library/dom";
import type { default as Snap } from "mocha-snap";

import createBrowser from "./utils/create-browser";
import createTracker from "./utils/create-tracker";
import { writeTempFile } from "./utils/temp-fs";

export type FixtureConfig = {
  input?: Record<string, unknown>;
  steps?: (
    | Record<string, unknown>
    | ((screen: BoundFunctions<typeof queries>) => void | Promise<void>)
  )[];
  migrations?: {
    [label: string]: {
      [index: number]: string | boolean | undefined;
    };
  }[];
  skipCompileDOM?: boolean;
  skipCompileHTML?: boolean;
  skipRenderDOM?: boolean;
  skipRenderHTML?: boolean;
  skipHydrate?: boolean;
  hasCompileErrors?: boolean;
  hasRuntimeErrors?: boolean;
};

const require = createRequire(import.meta.url);
const snap: typeof Snap = require("mocha-snap").default;
const cache = new Map<unknown, unknown>();
const baseConfig: compiler.Config = {
  cache,
  babelConfig: {
    babelrc: false,
    configFile: false,
    browserslistConfigFile: false,
  },
  writeVersionComment: false,
  resolveVirtualDependency(filename, { code, virtualPath }) {
    const resolved = path.resolve(filename, "..", virtualPath);
    writeTempFile(resolved, code);
    return virtualPath;
  },
};

const cwd = process.cwd();
const migrateConfig: compiler.Config = {
  ...baseConfig,
  output: "migrate",
  errorRecovery: true,
};
const htmlConfig: compiler.Config = { ...baseConfig, output: "html" };
const domConfig: compiler.Config = { ...baseConfig, output: "dom" };
const hydrateConfig: compiler.Config = {
  ...baseConfig,
  output: "hydrate",
  modules: "cjs",
};

register(htmlConfig);

const initComponents = require("./utils/init-components.marko").default;

for (const api of ["class", "widget"]) {
  describe(api, () => {
    const fixturesDir = path.join(import.meta.dirname, `fixtures-${api}`);
    for (const entry of fs.readdirSync(fixturesDir)) {
      if (entry.endsWith(".skip")) continue;

      describe(entry, () => {
        const fixtureDir = path.join(fixturesDir, entry);
        const relativeFixtureDir = path.relative(cwd, fixtureDir);
        const resolve = (file: string) => path.join(fixtureDir, file);
        const fixtureTemplateFile = resolve("./template.marko");
        const {
          input = {},
          steps = [],
          migrations = [],
          hasRuntimeErrors,
          hasCompileErrors,
          skipCompileHTML,
          skipCompileDOM,
          skipRenderHTML = hasCompileErrors ?? skipCompileHTML,
          skipRenderDOM = hasCompileErrors ?? skipCompileDOM,
          skipHydrate = hasCompileErrors ?? skipRenderHTML ?? skipRenderDOM,
        }: FixtureConfig = (() => {
          const resolved = resolve("test.ts");
          return fs.existsSync(resolved) ? require(resolved).default : {};
        })();

        afterEach(() => cache.clear());

        describe("compile", () => {
          const testMigrate = hasCompileErrors ? it.skip : it;
          testMigrate("auto-migrate", () =>
            snapCompiledTemplates(migrateConfig),
          );

          if (migrations.length) {
            let diagnostics: Diagnostic[];
            let migrationIndex = 0;
            for (const migration of migrations) {
              testMigrate(`manual-migrate ${migrationIndex++}`, async () => {
                const indexByLabel = new Map<string, number>();
                const applyFixes = new Map<number, unknown>();
                diagnostics ??= (
                  await compiler.compileFile(fixtureTemplateFile, migrateConfig)
                ).meta.diagnostics;

                for (
                  let diagIndex = 0;
                  diagIndex < diagnostics.length;
                  diagIndex++
                ) {
                  const { label, fix } = diagnostics[diagIndex];
                  const answersForLabel = migration[label];
                  if (answersForLabel) {
                    const answerIndex = indexByLabel.get(label) ?? 0;
                    const answers = migration[label];
                    indexByLabel.set(label, answerIndex + 1);
                    if (!answers || !(answerIndex in answers)) continue;

                    const answer = answers[answerIndex];
                    assert(
                      fix,
                      "Unexpected answer to a diagnostic without a fix.",
                    );

                    if (answer !== undefined) {
                      if (fix === true) {
                        assert(
                          typeof answer === "undefined",
                          "Unexpected non undefined answer to a default applied fix.",
                        );
                      } else {
                        switch (fix.type) {
                          case "confirm":
                            assert(
                              typeof answer === "boolean",
                              "Unexpected non boolean answer to a confirm fix.",
                            );
                            break;
                          case "select":
                            assert(
                              typeof answer === "string",
                              "Unexpected non string answer to a select fix.",
                            );
                            break;
                        }
                      }
                    }

                    applyFixes.set(diagIndex, answer);
                  }
                }

                for (const label in migration) {
                  const totalAnswersForLabel = indexByLabel.get(label);
                  assert(
                    totalAnswersForLabel &&
                      Math.max(
                        ...Object.keys(migration[label]).map((n) =>
                          parseInt(n, 10),
                        ),
                      ) < totalAnswersForLabel,
                    `Missing diagnostic with label "${label}"`,
                  );
                }

                await snapCompiledTemplate(
                  fixtureTemplateFile,
                  path.relative(fixtureDir, fixtureTemplateFile),
                  { ...migrateConfig, applyFixes },
                );
              });
            }
          }

          (skipCompileHTML ? it.skip : it)("html", () =>
            snapCompiledTemplates(htmlConfig),
          );
          (skipCompileDOM ? it.skip : it)("dom", () =>
            snapCompiledTemplates(domConfig),
          );

          async function snapCompiledTemplates(config: compiler.Config) {
            const errors: Error[] = [];

            for await (const relativeFile of fs.promises.glob("**/*.marko", {
              cwd: fixtureDir,
              exclude: ["**/__snapshots__"],
            })) {
              const file = resolve(relativeFile);
              try {
                await snapCompiledTemplate(
                  file,
                  relativeFile.replace(
                    ".marko",
                    config.output === "migrate" ? ".marko" : ".js",
                  ),
                  config,
                );
              } catch (err) {
                errors.push(err as Error);
              }
            }

            switch (errors.length) {
              case 0:
                break;
              case 1:
                throw errors[0];
              default:
                throw new AggregateError(
                  errors,
                  `\n${errors.join("\n").replace(/^(?!\s*$)/gm, "\t")}`,
                );
            }
          }

          async function snapCompiledTemplate(
            inputFile: string,
            outputFile: string,
            config: compiler.Config,
          ) {
            await (hasCompileErrors ? snap.catch : snap)(
              async () =>
                replaceFilePaths(
                  (await compiler.compileFile(inputFile, config)).code,
                ),
              {
                file: hasCompileErrors ? `${outputFile}.error.txt` : outputFile,
                dir: fixtureDir,
              },
            );
          }
        });

        describe("render", () => {
          (skipRenderHTML ? it.skip : it)("html", async () => {
            await snapMD(async () => (await renderHTML()).tracker.getLogs());
          });

          (skipRenderDOM ? it.skip : it)("dom", async () => {
            await snapMD(async () => {
              const browser = createBrowser({
                dir: fixtureDir,
                extensions: register({
                  ...domConfig,
                  extensions: {},
                }),
              });

              const { window } = browser;
              const { document } = window;
              const instance = browser
                .require(fixtureTemplateFile)
                .default.renderSync(input)
                .appendTo(document.body)
                .getComponent();
              const screen = within(document.body);
              const tracker = createTracker(browser.window, document.body);

              try {
                await browser.yield();
                tracker.logUpdate(input);

                for (const update of steps) {
                  if (typeof update === "function") {
                    await update(screen);
                  } else {
                    instance.input = update;
                  }

                  await browser.yield();
                  tracker.logUpdate(update);
                }

                return tracker.getLogs();
              } finally {
                tracker.cleanup();
                instance.destroy();
              }
            });
          });

          (skipHydrate ? it.skip : it)("hydrate", async () => {
            await snapMD(async () => {
              const { browser } = await renderHTML();
              const { window } = browser;
              const { document } = window;
              // Runs the CommonJS entry as Node would, with its own exports.
              (
                (0, window.eval)(
                  `(exports,require)=>{${
                    (
                      await compiler.compileFile(
                        fixtureTemplateFile,
                        hydrateConfig,
                      )
                    ).code
                  }}`,
                ) as (exports: object, require: typeof browser.require) => void
              )({}, browser.require);

              const screen = within(document.body);
              const tracker = createTracker(window, document.body);

              try {
                await browser.yield();
                tracker.logUpdate(input);

                for (const update of steps) {
                  // if new input is detected, stop testing
                  // this will be covered by the client tests
                  if (typeof update !== "function") break;

                  await update(screen);
                  await browser.yield();
                  tracker.logUpdate(update);
                }

                return tracker.getLogs();
              } finally {
                tracker.cleanup();
              }
            });
          });

          // Hydration render will use the same browser instance as the HTML render.
          let htmlResult: {
            browser: ReturnType<typeof createBrowser>;
            tracker: ReturnType<typeof createTracker>;
          };
          async function renderHTML() {
            if (htmlResult) return htmlResult;

            const logs: string[] = [];
            let buffer = "";
            let html = "";
            await initComponents.render(
              {
                template: require(fixtureTemplateFile).default,
                templateInput: input,
              },
              {
                write(chunk: string) {
                  buffer += chunk;
                  html += chunk;
                },
                flush() {
                  if (buffer) {
                    logs.push(`# Write\n${indent(buffer)}`);
                    buffer = "";
                  }
                },
                end(chunk?: string) {
                  if (chunk) {
                    buffer += chunk;
                    html += chunk;
                  }

                  this.flush();
                },
                emit(type: string, ...args: unknown[]) {
                  logs.push(
                    `# Emit ${type}${args.map((arg) => `\n${indent(arg)}`)}`,
                  );
                },
              } as Writable & { flush(): void },
            );

            const browser = createBrowser({
              dir: fixtureDir,
              html: `<!DOCTYPE html><html><head></head><body>${html}</body></html>`,
              extensions: register({
                ...domConfig,
                extensions: {},
              }),
            });

            const { window } = browser;
            const { document } = window;
            const tracker = createTracker(window, document.body);

            for (const msg of logs) {
              tracker.log(msg);
            }

            try {
              await browser.yield();
              tracker.logUpdate(input);
              return (htmlResult = { browser, tracker });
            } finally {
              tracker.cleanup();
            }
          }
        });

        function snapMD(fn: () => unknown) {
          return (hasRuntimeErrors ? snap.catch : snap)(
            async () => replaceFilePaths(String(await fn())),
            {
              ext: `.md`,
              dir: fixtureDir,
            },
          );
        }

        function replaceFilePaths(str: string) {
          return str
            .replaceAll(cwd, "<cwd>")
            .replaceAll(relativeFixtureDir, "<fixture-dir>");
        }
      });
    }
  });
}

describe("widget scripts", () => {
  it("can be read after compiles that share a cache", () => {
    const cache = new Map();
    for (const modules of ["cjs", "esm", undefined] as const) {
      const { meta } = compiler.compileSync(
        '<div w-bind="./widget"/>',
        path.join(import.meta.dirname, "widget.marko"),
        { ...baseConfig, cache, output: "dom", modules },
      );
      const [dep] = meta.deps as { code: string }[];
      assert.match(dep.code, modules === "cjs" ? /^require\(/ : /^import /);
    }
  });

  // One compiler shares what it migrated between both formats.
  const core = new Compiler({ root: cwd });
  const filename = path.join(import.meta.dirname, "widget.marko");
  for (const [name, source] of [
    ["w-id without w-bind", '<div w-id="a"/>'],
    ["w-bind", '<div w-bind="./widget"/>'],
    ["widget-types", '<widget-types a="./widget"/>\n<div w-bind="a"/>'],
  ]) {
    it(`uses the output's module format for ${name}`, () => {
      for (const modules of ["cjs", "esm", "cjs"] as const) {
        for (const target of [
          { output: "dom" },
          { entry: "client" },
        ] as const) {
          const [file] = core.compileSync(filename, {
            ...target,
            modules,
            source,
          }).files;
          assert.match(
            file.code,
            modules === "cjs" ? /^require\(/ : /^import \{defineWidget\} /,
          );
        }
      }
    });
  }
});

function indent(data: unknown) {
  return String(data).replace(/^(?!\s*$)/gm, "  ");
}
