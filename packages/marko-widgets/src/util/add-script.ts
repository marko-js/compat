import type { Config, types as t } from "@marko/compiler";
import { getFile } from "@marko/compiler/babel-utils";

/** Adds a browser script to a template, in the module format of each output. */
export function addScript(
  file: t.BabelFile,
  virtualPath: string,
  code: { cjs: string; esm: string },
) {
  const migrateOpts = file.markoOpts as Config;
  file.metadata.marko.deps.push({
    type: "js",
    virtualPath,
    // `@marko/compiler/core` migrates once for every output, then sets `modules` for each.
    get code() {
      const { modules } =
        "modules" in migrateOpts
          ? migrateOpts
          : (getFile().markoOpts as Config);
      return modules === "cjs" ? code.cjs : code.esm;
    },
  });
}
