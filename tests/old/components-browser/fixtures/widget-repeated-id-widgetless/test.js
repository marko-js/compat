var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});
  var childWidgets = widget.getWidgets("childWidget");
  assert.equal(childWidgets.length, 3);
};
