var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});

  var el = widget.getEl("transitive");

  assert.equal(el.tagName, "BUTTON");
};
