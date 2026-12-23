var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});

  var button1Widget = widget.getWidget("button1");

  assert.equal(button1Widget.el.innerHTML, "Initial Button Label");
  assert.ok(button1Widget.el.className.includes("large"));

  button1Widget.setSize("small");
  button1Widget.update();

  assert.equal(button1Widget.el.innerHTML, "Initial Button Label");
  assert.ok(button1Widget.el.className.includes("small"));

  widget.setState("buttonLabel", "New Button Label");
  widget.update();

  assert.equal(button1Widget.el.innerHTML, "New Button Label");
  assert.ok(button1Widget.el.className.includes("large")); // Size will revert back to large since it was not driven by state
};
