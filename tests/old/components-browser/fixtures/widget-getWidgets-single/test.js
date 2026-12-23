var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});
  assert.equal(widget.getWidgets("bar").length, 1);
  assert.equal(widget.getWidgets("bar")[0].name, "app-foo");
};
