import path from "path";

import createContextRequire from "context-require";
import { type ConstructorOptions, JSDOM } from "jsdom";
import { resolveSync } from "resolve-sync";

export default function createBrowser({
  dir,
  html,
  extensions,
  ...domOptions
}: {
  dir: string;
  html?: string;
  extensions?: import("context-require").Types.Hooks;
} & Omit<ConstructorOptions, "dir" | "extensions">) {
  const context = new JSDOM(
    html || "<!DOCTYPE html><html><head></head><body></body></html>",
    {
      runScripts: "dangerously",
      pretendToBeVisual: true,
      ...domOptions,
    },
  );
  const exts = [".js", ".json", ".ts", ...Object.keys(extensions || {})];
  const window = context.window as unknown as Window & typeof globalThis;

  return {
    ...context,
    window,
    yield: (() => {
      const id = `${Math.random()}`;
      let queue: (() => void)[] = [];
      window.addEventListener("message", ({ data }) => {
        if (data === id) {
          const callbacks = queue;
          queue = [];
          for (const cb of callbacks) {
            cb();
          }
        }
      });

      return () => {
        return new Promise<void>((resolve) => {
          if (queue.push(resolve) === 1) {
            window.postMessage(id, "*");
          }
        });
      };
    })(),
    require: createContextRequire({
      dir,
      context,
      extensions,
      resolve(basedir, req) {
        return resolveSync(req, {
          from: path.join(basedir, "_"),
          exts,
          browser: true,
          require: true,
          fields: ["browser", "main"],
        }) as string;
      },
    }),
  };
}
