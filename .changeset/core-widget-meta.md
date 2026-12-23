---
"marko-widgets": patch
---

Leave a widget template's metadata out unless the `meta` option asks for it. Compiled through `@marko/compiler/core`, which leaves that option unset, every widget template carried a metadata block that reads `__filename`.
