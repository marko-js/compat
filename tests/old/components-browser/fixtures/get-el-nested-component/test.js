var assert = require("assert/strict");

module.exports = function (helpers) {
  var component = helpers.mount(require.resolve("./template.marko"));

  assert.equal(component.getEl("child").tagName, "SPAN");
};
