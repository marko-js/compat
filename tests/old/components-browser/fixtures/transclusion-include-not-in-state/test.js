var assert = require("assert/strict");

module.exports = function (helpers) {
  var component = helpers.mount(require.resolve("./index"), {
    name: "Frank",
  });

  var buttonComponent = component.getComponent("button");
  assert.ok(buttonComponent.el.innerHTML.includes("Frank"));
  assert.equal(buttonComponent.el.className, "app-button app-button-small");

  component.input = { name: "John " };
  component.update();

  assert.ok(buttonComponent.el.innerHTML.includes("John"));

  buttonComponent.setSize("large");
  buttonComponent.update();
  assert.ok(buttonComponent.el.innerHTML.includes("John"));
  assert.equal(buttonComponent.el.className, "app-button app-button-large");
};
