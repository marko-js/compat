var assert = require("assert/strict");
var lifecycle = require("./lifecycle-recorder");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {
    shouldBind: true,
    name: "Frank",
  });

  var targetEl = helpers.targetEl;

  assert.ok(targetEl.innerHTML.includes("Hello Frank!"));
  assert.deepEqual(lifecycle.events[widget.id], [
    "init",
    "onRender:firstRender",
  ]);

  widget.setState("name", "Jane");

  assert.ok(targetEl.innerHTML.includes("Hello Frank!"));
  assert.deepEqual(lifecycle.events[widget.id], [
    "init",
    "onRender:firstRender",
  ]);

  widget.update();

  assert.ok(targetEl.innerHTML.includes("Hello Jane!"));
  assert.deepEqual(lifecycle.events[widget.id], [
    "init",
    "onRender:firstRender",
    "onBeforeUpdate",
    "onUpdate",
    "onRender",
  ]);

  widget.setState("shouldBind", false);
  widget.update();

  assert.deepEqual(lifecycle.events[widget.id], [
    "init",
    "onRender:firstRender",
    "onBeforeUpdate",
    "onUpdate",
    "onRender",
    "onBeforeUpdate",
    "onBeforeDestroy",
    "onDestroy",
  ]);

  widget.setState("shouldBind", true);
  widget.update();

  assert.deepEqual(lifecycle.events[widget.id], [
    "init",
    "onRender:firstRender",
    "onBeforeUpdate",
    "onUpdate",
    "onRender",
    "onBeforeUpdate",
    "onBeforeDestroy",
    "onDestroy",
    "init",
    "onRender:firstRender",
  ]);

  lifecycle.reset();
};
