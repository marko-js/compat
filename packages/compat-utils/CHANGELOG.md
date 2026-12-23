# @marko/compat-utils

## 1.0.4

### Patch Changes

- [#36](https://github.com/marko-js/compat/pull/36) [`bae2fbb`](https://github.com/marko-js/compat/commit/bae2fbbf89ee2bd6f692c87beba2deffbfb005e2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Use `@marko/compiler/babel-utils` instead of the deprecated `@marko/babel-utils` package, which fails to load with newer versions of `@marko/compiler` (`Cannot find module 'lasso-package-root'`). The `@marko/compiler` peer dependency is now `^5.39.10`.

## 1.0.3

### Patch Changes

- [#26](https://github.com/marko-js/compat/pull/26) [`a62ac60e574c1de9dc191932a60dfe10436250b7`](https://github.com/marko-js/compat/commit/a62ac60e574c1de9dc191932a60dfe10436250b7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve handling of non standard template literals.

## 1.0.2

### Patch Changes

- [#22](https://github.com/marko-js/compat/pull/22) [`cc693723ad05215b6ec8195c9ab5552aeea2900f`](https://github.com/marko-js/compat/commit/cc693723ad05215b6ec8195c9ab5552aeea2900f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix incompatibilty with latest @marko/compiler

## 1.0.1

### Patch Changes

- [#9](https://github.com/marko-js/compat/pull/9) [`705598e`](https://github.com/marko-js/compat/commit/705598ef6bb7d136c1d948d1639b7a14c2289f0c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Only skip directive migrations for specific tags that handle all attributes. Previously any migrated tag was not properly getting directives migrated.

- [#9](https://github.com/marko-js/compat/pull/9) [`33b1d0d`](https://github.com/marko-js/compat/commit/33b1d0d723c82ade65f27a31910120a29f522417) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Migrate tags with arguments to regular attributes or spreads.

## 1.0.0

### Major Changes

- [`7596527`](https://github.com/marko-js/compat/commit/759652785293c56649165a3862c83ed5f1389d8f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Initial release.
