var assert = require("assert/strict");

module.exports = function (helpers) {
  helpers.mount(require.resolve("./index"), {
    name: "Frank",
  });
  var targetEl = helpers.targetEl;
  assert.equal(targetEl.innerHTML, "Hello Frank!");
};
