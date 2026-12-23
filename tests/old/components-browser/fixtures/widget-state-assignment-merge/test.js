var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./"));
  assert.equal(Object.keys(widget.state.toJSON()).length, 2);
  assert.equal(widget.state.size, "normal");
  assert.equal(widget.state.variant, "primary");

  widget.state = {};
  assert.equal(Object.keys(widget.state.toJSON()).length, 2);
  assert.equal(widget.state.size, "normal");
  assert.equal(widget.state.variant, "primary");

  widget.state = { newProp: 1 };

  assert.equal(Object.keys(widget.state.toJSON()).length, 3);
  assert.equal(widget.state.size, "normal");
  assert.equal(widget.state.variant, "primary");
  assert.equal(widget.state.newProp, 1);
};
