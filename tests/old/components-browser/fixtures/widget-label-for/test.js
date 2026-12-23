var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});
  var label = widget.getEl("label");
  var forElId = label.getAttribute("for");
  var inputEl = document.getElementById(forElId);

  assert.ok(forElId);
  assert.equal(inputEl.value, "test");
  assert.equal(label.getAttribute("w-for"), null);
};
