var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {
    colors: ["red", "green", "blue"],
  });

  assert.ok(widget.el.innerHTML.includes("red"));
  assert.ok(widget.el.innerHTML.includes("green"));
  assert.ok(widget.el.innerHTML.includes("blue"));

  // NOTE: name does *not* have an update handler
  widget.addColor("orange");
  widget.update();

  assert.ok(widget.el.innerHTML.includes("red"));
  assert.ok(widget.el.innerHTML.includes("green"));
  assert.ok(widget.el.innerHTML.includes("blue"));
  assert.ok(widget.el.innerHTML.includes("orange"));
};
