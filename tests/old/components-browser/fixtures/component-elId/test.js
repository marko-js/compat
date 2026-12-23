var assert = require("assert/strict");

module.exports = function (helpers) {
  var component = helpers.mount(require.resolve("./index"), {});
  var root = component.getEl("root");
  assert.ok(root.dataset.id.includes("-1"));
};
