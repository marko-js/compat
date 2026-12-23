var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});
  helpers.triggerClick(widget.getEl("button"));
  assert.equal(widget.divClicked, false);
  assert.equal(widget.buttonClicked, true);
};
