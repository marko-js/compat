var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});

  var oldEl = widget.el;

  var button1Widget = widget.getWidget("button1");
  var button2Widget = widget.getWidget("button2");

  assert.ok(button1Widget.el.className.includes("small"));
  assert.ok(button2Widget.el.className.includes("small"));

  assert.ok(button1Widget.el.innerHTML.includes("Initial Label"));
  assert.ok(button2Widget.el.innerHTML.includes("Initial Label"));

  widget.setState("buttonSize", "large");
  widget.update();

  assert.equal(button1Widget, widget.getWidget("button1"));
  assert.equal(button2Widget, widget.getWidget("button2"));

  assert.ok(button1Widget.el.className.includes("large"));
  assert.ok(button2Widget.el.className.includes("small"));

  assert.ok(button1Widget.el.innerHTML.includes("Initial Label"));
  assert.ok(button2Widget.el.innerHTML.includes("Initial Label"));

  assert.equal(widget.el, oldEl);
};
