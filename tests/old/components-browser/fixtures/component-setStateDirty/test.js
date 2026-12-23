var assert = require("assert/strict");

module.exports = function (helpers) {
  var component = helpers.mount(require.resolve("./index"), {
    colors: ["red", "green", "blue"],
  });

  assert.ok(component.el.innerHTML.includes("red"));
  assert.ok(component.el.innerHTML.includes("green"));
  assert.ok(component.el.innerHTML.includes("blue"));

  component.addColor("orange");
  component.update();

  assert.ok(component.el.innerHTML.includes("red"));
  assert.ok(component.el.innerHTML.includes("green"));
  assert.ok(component.el.innerHTML.includes("blue"));
  assert.ok(component.el.innerHTML.includes("orange"));
};
