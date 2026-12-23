var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});

  assert.equal(widget.updatedX, undefined);

  widget.destroy();

  assert.equal(widget.updatedX, undefined);

  widget.setState("x", 2);
  widget.update();

  assert.equal(widget.updatedX, true);
};
