var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});

  var el = widget.el;
  var fooLink = widget.getEl("fooLink");

  widget.destroy();

  // Make sure the widget is removed from the DOM tree

  assert.equal(el.parentNode == null, true);

  // Make sure there are no DOM event listeners
  widget.clearLog();
  helpers.triggerMouseEvent(fooLink, "mouseout");
  assert.deepEqual(widget.logOutput, []);
};
