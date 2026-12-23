var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});

  helpers.triggerClick(widget.getEl("inputWithoutHandler"));
  assert.equal(widget.clicked, false);

  helpers.triggerClick(widget.getEl("inputWithHandler"));
  assert.equal(widget.clicked, true);

  // Reset widget.clicked
  widget.clicked = false;

  helpers.triggerClick(widget.getEl("inputWithLiteralHandler"));
  assert.equal(widget.clicked, true);
};
