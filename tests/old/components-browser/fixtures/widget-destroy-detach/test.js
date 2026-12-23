var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});
  var el = widget.el;

  assert.equal(widget.el.parentNode, helpers.targetEl);
  widget.destroy();
  assert.equal(widget.el == null, true);
  assert.equal(el.parentNode == null, true);
};
