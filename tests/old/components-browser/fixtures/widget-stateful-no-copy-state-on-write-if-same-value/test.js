var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {
    size: "large",
    label: "Initial Label",
  });

  var oldState = widget.state;
  widget.setState("size", "large");
  assert.equal(widget.state, oldState);
  widget.update();
};
