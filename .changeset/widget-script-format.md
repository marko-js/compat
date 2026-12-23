---
"marko-widgets": patch
---

Register widgets with a CommonJS script when a CommonJS output asks for one through `@marko/compiler/core`. That compiler sets the module format after templates are migrated, so the script was always an ES module, and Lasso pages and Jest tests with a `w-bind` template failed to parse.
