var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});

  helpers.triggerMouseMove(widget.getEl("inputWithoutHandler"));
  assert.equal(widget.mouseMoved, false);

  helpers.triggerMouseMove(widget.getEl("inputWithHandler"));
  assert.equal(widget.mouseMoved, true);

  // Reset widget.mouseMoved
  widget.mouseMoved = false;

  helpers.triggerMouseMove(widget.getEl("inputWithLiteralHandler"));
  assert.equal(widget.mouseMoved, true);
};
