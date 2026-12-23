var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});

  var button1Widget = widget.getWidget("button1");

  assert.ok(button1Widget.el.innerHTML.includes("Initial Button Label"));
  assert.ok(button1Widget.el.className.includes("large"));

  button1Widget.setSize("small");
  button1Widget.update();

  assert.ok(button1Widget.el.innerHTML.includes("Initial Button Label"));
  assert.ok(button1Widget.el.className.includes("small"));
};
