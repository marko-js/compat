---
"@marko/compat-utils": patch
"@marko/compat-v4": patch
"marko-widgets": patch
---

Use `@marko/compiler/babel-utils` instead of the deprecated `@marko/babel-utils` package, which fails to load with newer versions of `@marko/compiler` (`Cannot find module 'lasso-package-root'`). The `@marko/compiler` peer dependency is now `^5.39.10`.
