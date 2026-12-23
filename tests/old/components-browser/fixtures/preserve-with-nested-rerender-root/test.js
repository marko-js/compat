var assert = require("assert/strict");

module.exports = async function (helpers) {
  var isHydrate = helpers.isHydrate;
  var component = helpers.mount(require.resolve("./index"));

  var preservedText = component.getEl("preserved");
  var unpreservedText = component.getEl("unpreserved");
  var counter = component.getComponent("counter");
  var button = counter.getEl("button");

  assert.equal(preservedText.textContent, isHydrate ? "Server" : "Browser");
  assert.equal(unpreservedText.textContent, "Browser");
  assert.equal(button.textContent, isHydrate ? "0" : "10");

  var updated = new Promise((resolve) => counter.once("update", resolve));
  button.click();
  await updated;

  assert.equal(button.textContent, isHydrate ? "1" : "11");
};
