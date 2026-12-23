var assert = require("assert/strict");

module.exports = function (helpers) {
  var component = helpers.mount(require.resolve("./template.marko"), {
    name: "Frank",
  });
  var widget = component.getComponent("legacy-widget");

  assert.ok(widget.el.innerHTML.includes("Hello Frank!"));

  widget.setName("Jane");
  widget.update();

  assert.ok(widget.el.innerHTML.includes("Hello Jane!"));
};
