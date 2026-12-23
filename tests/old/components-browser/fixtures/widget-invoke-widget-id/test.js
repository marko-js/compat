var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});

  var barWidget = widget.getWidget("barTest");
  assert.equal(barWidget != null, true);
  assert.equal(barWidget.name, "app-bar");
};
