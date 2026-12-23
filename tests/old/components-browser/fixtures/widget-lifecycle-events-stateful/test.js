var assert = require("assert/strict");
var lifecycle = require("./lifecycle-recorder");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {
    name: "Frank",
    messageCount: 10,
  });

  var targetEl = helpers.targetEl;

  assert.ok(targetEl.innerHTML.includes("Hello Frank!"));
  assert.ok(targetEl.innerHTML.includes("10"));

  assert.deepEqual(lifecycle.events[widget.id], [
    "init",
    "onRender:firstRender",
  ]);

  assert.deepEqual(lifecycle.events[widget.getWidget("nestedStateful").id], [
    "init",
    "onRender:firstRender",
  ]);

  assert.deepEqual(lifecycle.events.foo, ["init", "onRender:firstRender"]);

  // NOTE: messageCount has an update handler
  widget.setState("messageCount", 999);
  assert.ok(targetEl.innerHTML.includes("Hello Frank!"));
  assert.ok(targetEl.innerHTML.includes("10"));
  assert.deepEqual(lifecycle.events[widget.id], [
    "init",
    "onRender:firstRender",
  ]);
  widget.update();

  assert.ok(targetEl.innerHTML.includes("Hello Frank!"));
  assert.ok(targetEl.innerHTML.includes("999"));

  assert.deepEqual(lifecycle.events[widget.id], [
    "init",
    "onRender:firstRender",
    "onBeforeUpdate",
    "onUpdate",
  ]);

  assert.deepEqual(lifecycle.events[widget.getWidget("nestedStateful").id], [
    "init",
    "onRender:firstRender",
    "onBeforeUpdate",
    "onUpdate",
    "onRender",
  ]);

  assert.deepEqual(lifecycle.events.foo, ["init", "onRender:firstRender"]);

  // NOTE: name does *not* have an update handler
  widget.setState("name", "Jane");
  assert.ok(targetEl.innerHTML.includes("Hello Frank!"));
  assert.ok(targetEl.innerHTML.includes("999"));
  assert.deepEqual(lifecycle.events[widget.id], [
    "init",
    "onRender:firstRender",
    "onBeforeUpdate",
    "onUpdate",
  ]);
  widget.update();

  assert.ok(targetEl.innerHTML.includes("Hello Jane!"));
  assert.ok(targetEl.innerHTML.includes("999"));

  assert.deepEqual(lifecycle.events[widget.id], [
    "init",
    "onRender:firstRender",
    "onBeforeUpdate",
    "onUpdate",
    "onBeforeUpdate",
    "onUpdate",
    "onRender",
  ]);

  assert.deepEqual(lifecycle.events[widget.getWidget("nestedStateful").id], [
    "init",
    "onRender:firstRender",
    "onBeforeUpdate",
    "onUpdate",
    "onRender",
  ]);

  assert.deepEqual(lifecycle.events.foo, [
    "init",
    "onRender:firstRender",
    "onBeforeUpdate",
    "onUpdate",
    "onRender",
  ]);

  var nestedStateful = widget.getWidget("nestedStateful");

  widget.destroy();

  assert.deepEqual(lifecycle.events[widget.id], [
    "init",
    "onRender:firstRender",
    "onBeforeUpdate",
    "onUpdate",
    "onBeforeUpdate",
    "onUpdate",
    "onRender",
    "onBeforeDestroy",
    "onDestroy",
  ]);

  assert.deepEqual(lifecycle.events[nestedStateful.id], [
    "init",
    "onRender:firstRender",
    "onBeforeUpdate",
    "onUpdate",
    "onRender",
    "onBeforeDestroy",
    "onDestroy",
  ]);

  assert.deepEqual(lifecycle.events.foo, [
    "init",
    "onRender:firstRender",
    "onBeforeUpdate",
    "onUpdate",
    "onRender",
    "onBeforeDestroy",
    "onDestroy",
  ]);

  lifecycle.reset();
};

module.exports.fails = "issue #1038";
