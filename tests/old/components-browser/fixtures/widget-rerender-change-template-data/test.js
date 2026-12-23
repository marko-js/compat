var assert = require("assert/strict");

module.exports = function (helpers) {
  var targetEl = helpers.targetEl;

  helpers.mount(require.resolve("./template.marko"), {
    item: {
      test: 1,
    },
  });

  assert.ok(targetEl.innerHTML.includes("Test is 1"));
};
