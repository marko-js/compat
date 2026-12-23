"use strict";

const assert = require("assert/strict");
const fs = require("fs");
const path = require("path");
const { promisify } = require("util");

const update = "UPDATE_EXPECTATIONS" in process.env;

// Runs each of a suite's fixtures (bar any named `_*`) once per mode. Its `test.js` may
// export `skip` (or eg `skip_vdom`) for tests to leave out, and `fails` if known to fail.
module.exports = function autotest(suiteDir, modes) {
  const fixturesDir = path.join(suiteDir, "fixtures");

  for (const name of fs.readdirSync(fixturesDir)) {
    if (name[0] === "_") continue;
    const dir = path.join(fixturesDir, name);
    const resolve = (file) => path.join(dir, file);
    const main = fs.existsSync(resolve("test.js"))
      ? require(resolve("test.js"))
      : {};
    const context = {};

    describe(name, () => {
      for (const mode in modes) {
        modes[mode]({ dir, mode, context, resolve, snapshot, test });

        function test(fn) {
          if (main.skip || main[`skip_${mode}`]) {
            it.skip(mode, fn);
          } else if (main.fails) {
            it(`${mode} (known to fail)`, async function () {
              const run = (fn.length ? promisify(fn) : fn).bind(this);
              await assert.rejects(async () => run());
            });
          } else {
            it(mode, fn);
          }
        }
      }
    });

    function snapshot(actual, prefix = "") {
      const file = resolve(`${prefix}expected.html`);
      if (update && !main.fails) {
        fs.writeFileSync(file, actual);
      } else {
        const expected = fs.readFileSync(file, "utf8");
        // Editors end a file with a newline.
        assert.equal(actual.replace(/\n$/, ""), expected.replace(/\n$/, ""));
      }
    }
  }
};
