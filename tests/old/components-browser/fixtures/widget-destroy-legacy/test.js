var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});

  assert.equal(widget.getWidget("bar") == null, false);

  widget.getWidget("bar").destroy();

  assert.equal(widget.getWidget("bar") == null, true);
};
