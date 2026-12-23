var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});
  var fooEvent = null;
  var fooEventThis = null;

  function fooListener() {
    fooEvent = arguments;
    fooEventThis = this;
  }

  widget.on("foo", fooListener);

  widget.emit("foo", "a", "b");

  assert.equal(fooEvent[0], "a");

  assert.equal(fooEvent[1], "b");
  assert.equal(fooEventThis, widget);

  fooEvent = null;

  widget.removeListener("foo", fooListener);

  widget.emit("foo", "a", "b");

  assert.equal(fooEvent, null);
};
