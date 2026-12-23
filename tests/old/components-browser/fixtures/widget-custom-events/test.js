var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});

  var testEventFired = false;

  widget.getWidget("bar").on("testEvent", function (a, b) {
    assert.equal(a, "a");
    assert.equal(b, "b");
    testEventFired = true;
  });

  widget.getWidget("bar").emitTestEvent();

  assert.equal(testEventFired, true);
};
