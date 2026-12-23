// Node strips the types from our sources but leaves their imports alone, so this
// resolves the ones without an extension, and `@marko/compat-utils` to its source.
import { createRequire, registerHooks } from "module";
import { fileURLToPath, pathToFileURL } from "url";

import { resolveSync } from "resolve-sync";

const compatUtils = new URL(
  "../packages/compat-utils/src/index.ts",
  import.meta.url,
).href;

// Node 22 does not run the hooks below for `require.resolve`, which finds our plugins.
const { extensions } = createRequire(import.meta.url);
extensions[".ts"] ??= extensions[".js"];

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "@marko/compat-utils") {
      return { url: compatUtils, shortCircuit: true };
    }

    try {
      return nextResolve(specifier, context);
    } catch (err) {
      const resolved =
        context.parentURL?.startsWith("file:") &&
        resolveSync(specifier, {
          from: fileURLToPath(context.parentURL),
          exts: [".ts", ".js", ".json"],
          silent: true,
        });
      if (!resolved) throw err;
      return { url: pathToFileURL(resolved).href, shortCircuit: true };
    }
  },
});
