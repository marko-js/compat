var assert = require("assert/strict");

module.exports = function (helpers) {
  var component = helpers.mount(require.resolve("./index"), {
    size: "large",
    label: "Initial Label",
  });

  assert.ok(component.el.className.includes("large"));

  component.setSize("small");
  component.update();

  assert.ok(component.el.className.includes("small"));
};
