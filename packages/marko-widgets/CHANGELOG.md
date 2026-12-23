# marko-widgets

## 8.1.0

### Minor Changes

- [#38](https://github.com/marko-js/compat/pull/38) [`02180a7`](https://github.com/marko-js/compat/commit/02180a7d15001ea390d680d2b0f36101f9f8e6b9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Need `@marko/compiler` 5.47 or later and `marko` 5.44.1 or later. `w-bind` and `<widget-types>` now let the compiler choose the module format of the scripts that register widgets. Compiles that share a cache no longer get each other's format.

## 8.0.20

### Patch Changes

- [#36](https://github.com/marko-js/compat/pull/36) [`bae2fbb`](https://github.com/marko-js/compat/commit/bae2fbbf89ee2bd6f692c87beba2deffbfb005e2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Leave a widget template's metadata out unless the `meta` option asks for it. Compiled through `@marko/compiler/core`, which leaves that option unset, every widget template carried a metadata block that reads `__filename`.

- [#36](https://github.com/marko-js/compat/pull/36) [`bae2fbb`](https://github.com/marko-js/compat/commit/bae2fbbf89ee2bd6f692c87beba2deffbfb005e2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix loading the ES module build in Node, which failed with `ERR_IMPORT_ATTRIBUTE_MISSING`.

- [#36](https://github.com/marko-js/compat/pull/36) [`bae2fbb`](https://github.com/marko-js/compat/commit/bae2fbbf89ee2bd6f692c87beba2deffbfb005e2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Use `@marko/compiler/babel-utils` instead of the deprecated `@marko/babel-utils` package, which fails to load with newer versions of `@marko/compiler` (`Cannot find module 'lasso-package-root'`). The `@marko/compiler` peer dependency is now `^5.39.10`.

- [#36](https://github.com/marko-js/compat/pull/36) [`bae2fbb`](https://github.com/marko-js/compat/commit/bae2fbbf89ee2bd6f692c87beba2deffbfb005e2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Register widgets with a CommonJS script when a CommonJS output asks for one through `@marko/compiler/core`. That compiler sets the module format after templates are migrated, so the script was always an ES module, and Lasso pages and Jest tests with a `w-bind` template failed to parse.
- Updated dependencies [[`bae2fbb`](https://github.com/marko-js/compat/commit/bae2fbbf89ee2bd6f692c87beba2deffbfb005e2)]:
  - @marko/compat-utils@1.0.4
  - @marko/compat-v4@1.0.14

## 8.0.19

### Patch Changes

- [#34](https://github.com/marko-js/compat/pull/34) [`71fff41`](https://github.com/marko-js/compat/commit/71fff418f07cd089cb13b2ea7bcc42810d8bce17) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with migrating unused macro params.

- Updated dependencies [[`71fff41`](https://github.com/marko-js/compat/commit/71fff418f07cd089cb13b2ea7bcc42810d8bce17)]:
  - @marko/compat-v4@1.0.13

## 8.0.18

### Patch Changes

- [#32](https://github.com/marko-js/compat/pull/32) [`0824d42`](https://github.com/marko-js/compat/commit/0824d42d29219ce7d11c8296fe1d781daf0b2296) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Make generated widget ids the same as tey were in v4.

## 8.0.17

### Patch Changes

- [#30](https://github.com/marko-js/compat/pull/30) [`85a1ba7`](https://github.com/marko-js/compat/commit/85a1ba7be0e628da7616f0873ed3a349d65bc135) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure legacy attribute tags are added to correct ast location.

- Updated dependencies [[`85a1ba7`](https://github.com/marko-js/compat/commit/85a1ba7be0e628da7616f0873ed3a349d65bc135)]:
  - @marko/compat-v4@1.0.12

## 8.0.16

### Patch Changes

- [#28](https://github.com/marko-js/compat/pull/28) [`81a9316`](https://github.com/marko-js/compat/commit/81a9316bbdd2e175f84a55997fef2fa6db12a334) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix compat with latest @marko/compiler attribute tags changes.

- Updated dependencies [[`81a9316`](https://github.com/marko-js/compat/commit/81a9316bbdd2e175f84a55997fef2fa6db12a334)]:
  - @marko/compat-v4@1.0.11

## 8.0.15

### Patch Changes

- [#26](https://github.com/marko-js/compat/pull/26) [`a62ac60e574c1de9dc191932a60dfe10436250b7`](https://github.com/marko-js/compat/commit/a62ac60e574c1de9dc191932a60dfe10436250b7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve handling of non standard template literals.

- Updated dependencies [[`a62ac60e574c1de9dc191932a60dfe10436250b7`](https://github.com/marko-js/compat/commit/a62ac60e574c1de9dc191932a60dfe10436250b7)]:
  - @marko/compat-v4@1.0.10
  - @marko/compat-utils@1.0.3

## 8.0.14

### Patch Changes

- [#24](https://github.com/marko-js/compat/pull/24) [`cd2b725ddb5ae07a6b4973831d68c823472c8acb`](https://github.com/marko-js/compat/commit/cd2b725ddb5ae07a6b4973831d68c823472c8acb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where non standard template literals were not transformed when used inside of the legacy dynamic attributes syntax.

- Updated dependencies [[`cd2b725ddb5ae07a6b4973831d68c823472c8acb`](https://github.com/marko-js/compat/commit/cd2b725ddb5ae07a6b4973831d68c823472c8acb)]:
  - @marko/compat-v4@1.0.9

## 8.0.13

### Patch Changes

- [#22](https://github.com/marko-js/compat/pull/22) [`cc693723ad05215b6ec8195c9ab5552aeea2900f`](https://github.com/marko-js/compat/commit/cc693723ad05215b6ec8195c9ab5552aeea2900f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix incompatibilty with latest @marko/compiler

- Updated dependencies [[`cc693723ad05215b6ec8195c9ab5552aeea2900f`](https://github.com/marko-js/compat/commit/cc693723ad05215b6ec8195c9ab5552aeea2900f)]:
  - @marko/compat-utils@1.0.2
  - @marko/compat-v4@1.0.8

## 8.0.12

### Patch Changes

- [#20](https://github.com/marko-js/compat/pull/20) [`88c6e9b`](https://github.com/marko-js/compat/commit/88c6e9b6d9f2fe09640e5b8db28fe469fc9fe1c6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with optimizing html output.

## 8.0.11

### Patch Changes

- [#18](https://github.com/marko-js/compat/pull/18) [`08b6ee5`](https://github.com/marko-js/compat/commit/08b6ee58cbd51a6fee42a66df2180d92442e98f6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve handling of non standard template literals when there are escape sequences.

- Updated dependencies [[`08b6ee5`](https://github.com/marko-js/compat/commit/08b6ee58cbd51a6fee42a66df2180d92442e98f6)]:
  - @marko/compat-v4@1.0.7

## 8.0.10

### Patch Changes

- [#16](https://github.com/marko-js/compat/pull/16) [`261aba9`](https://github.com/marko-js/compat/commit/261aba9185d8c7d13e67a1c015280296d9c19fc2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid circular references when registering widgets with defineComponent

## 8.0.9

### Patch Changes

- [`c042454`](https://github.com/marko-js/compat/commit/c0424540796edb2241575f333ff4d000a1dc7726) Thanks [@mlrawlings](https://github.com/mlrawlings)! - [#14](https://github.com/marko-js/compat/pull/14) avoid the nullish coalescing operator

- Updated dependencies [[`c042454`](https://github.com/marko-js/compat/commit/c0424540796edb2241575f333ff4d000a1dc7726)]:
  - @marko/compat-v4@1.0.6

## 8.0.8

### Patch Changes

- [`69c1d09`](https://github.com/marko-js/compat/commit/69c1d09af2047ec3c257f0caed24bcc54fb32727) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where layout-put was not properly camelcasing dashed names

## 8.0.7

### Patch Changes

- [`85f920c`](https://github.com/marko-js/compat/commit/85f920c22323cb0cd3c6a6da51d3e07dc14824c1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where the if directive was not removed from an else tag.

- Updated dependencies [[`85f920c`](https://github.com/marko-js/compat/commit/85f920c22323cb0cd3c6a6da51d3e07dc14824c1)]:
  - @marko/compat-v4@1.0.5

## 8.0.6

### Patch Changes

- [`c9fc240`](https://github.com/marko-js/compat/commit/c9fc240f1579c90b27d279ab1da8365db42606f8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where layout-placeholder's were not properly being converted to camelCase.

- Updated dependencies [[`0044e93`](https://github.com/marko-js/compat/commit/0044e93d26febfa14d153e3cd0aebc084351ff44), [`c6b3b0b`](https://github.com/marko-js/compat/commit/c6b3b0b92db74abc02f9d8976b65dc5c6c73ae9c)]:
  - @marko/compat-v4@1.0.4

## 8.0.5

### Patch Changes

- [#9](https://github.com/marko-js/compat/pull/9) [`705598e`](https://github.com/marko-js/compat/commit/705598ef6bb7d136c1d948d1639b7a14c2289f0c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure all tag migrations happen on exit so that directive migrations can run first.

- [#9](https://github.com/marko-js/compat/pull/9) [`705598e`](https://github.com/marko-js/compat/commit/705598ef6bb7d136c1d948d1639b7a14c2289f0c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Only skip directive migrations for specific tags that handle all attributes. Previously any migrated tag was not properly getting directives migrated.

- Updated dependencies [[`705598e`](https://github.com/marko-js/compat/commit/705598ef6bb7d136c1d948d1639b7a14c2289f0c), [`705598e`](https://github.com/marko-js/compat/commit/705598ef6bb7d136c1d948d1639b7a14c2289f0c), [`33b1d0d`](https://github.com/marko-js/compat/commit/33b1d0d723c82ade65f27a31910120a29f522417)]:
  - @marko/compat-v4@1.0.3
  - @marko/compat-utils@1.0.1

## 8.0.4

### Patch Changes

- [`dcc424d`](https://github.com/marko-js/compat/commit/dcc424d174a78eaee1278fe53fd26e074cb339d9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where a node was removed but the NodePath still exists while optimizing html.

## 8.0.3

### Patch Changes

- [#6](https://github.com/marko-js/compat/pull/6) [`dd221c1`](https://github.com/marko-js/compat/commit/dd221c1138ed7332301935b6195ccc9e91061372) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where user provided id on an element with `w-bind` was being replaced.

## 8.0.2

### Patch Changes

- [#4](https://github.com/marko-js/compat/pull/4) [`ad02286`](https://github.com/marko-js/compat/commit/ad02286bf28b66acafa1156dc381e61213be1456) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Allow namespace native tag attributes.

- Updated dependencies [[`ad02286`](https://github.com/marko-js/compat/commit/ad02286bf28b66acafa1156dc381e61213be1456)]:
  - @marko/compat-v4@1.0.2

## 8.0.1

### Patch Changes

- [#2](https://github.com/marko-js/compat/pull/2) [`008375a`](https://github.com/marko-js/compat/commit/008375ad1926976462e4dfa56a712a4e22ba6293) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where body-only-if migrator was not revisiting arguments

- Updated dependencies [[`008375a`](https://github.com/marko-js/compat/commit/008375ad1926976462e4dfa56a712a4e22ba6293)]:
  - @marko/compat-v4@1.0.1

## 8.0.0

### Major Changes

- [`7596527`](https://github.com/marko-js/compat/commit/759652785293c56649165a3862c83ed5f1389d8f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Initial release.

### Patch Changes

- Updated dependencies [[`7596527`](https://github.com/marko-js/compat/commit/759652785293c56649165a3862c83ed5f1389d8f)]:
  - @marko/compat-utils@1.0.0
  - @marko/compat-v4@1.0.0
