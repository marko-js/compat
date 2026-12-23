var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});

  var oldState = widget.state.toJSON();
  widget.setState("foo", "bar");

  assert.notEqual(widget.state.toJSON(), oldState);

  oldState = widget.state.toJSON();
  widget.setState("hello", "world");
  assert.equal(widget.state.toJSON(), oldState);
};
