var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {
    name: "Frank",
    messageCount: 10,
  });

  var targetEl = helpers.targetEl;

  assert.ok(
    targetEl.innerHTML.includes("Hello Frank! You have 10 new messages."),
  );

  assert.deepEqual(widget.lifecycleEvents, ["init", "onRender:firstRender"]);

  widget.setProps({
    name: "Jane",
    messageCount: 30,
  });
  assert.ok(
    targetEl.innerHTML.includes("Hello Frank! You have 10 new messages."),
  );

  assert.deepEqual(widget.lifecycleEvents, ["init", "onRender:firstRender"]);

  widget.update();

  assert.ok(
    targetEl.innerHTML.includes("Hello Jane! You have 30 new messages."),
  );

  assert.deepEqual(widget.lifecycleEvents, [
    "init",
    "onRender:firstRender",
    "onBeforeUpdate",
    "onUpdate",
    "onRender",
  ]);

  widget.destroy();

  assert.deepEqual(widget.lifecycleEvents, [
    "init",
    "onRender:firstRender",
    "onBeforeUpdate",
    "onUpdate",
    "onRender",
    "onBeforeDestroy",
    "onDestroy",
  ]);
};
