var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});

  var button1Widget = widget.getButton1();
  assert.equal(button1Widget != null, true);

  widget.destroyButton1();

  button1Widget = widget.getButton1();
  assert.equal(button1Widget === undefined, true);
  assert.equal(widget.getWidget("simple") == null, true);
};
