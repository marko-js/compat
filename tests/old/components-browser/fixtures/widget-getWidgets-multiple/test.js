var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});
  assert.equal(widget.getWidgets("bar").length, 2);
  assert.equal(widget.getWidgets("bar")[0].name, "a");
  assert.equal(widget.getWidgets("bar")[1].name, "b");
};
