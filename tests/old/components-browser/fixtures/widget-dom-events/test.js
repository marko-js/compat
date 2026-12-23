var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});

  widget.clearLog();

  // Trigger a click event on the root element
  helpers.triggerMouseEvent(widget.el, "click");
  assert.deepEqual(widget.logOutput, ["el:click"]);

  widget.clearLog();
  helpers.triggerMouseEvent(widget.getEl("button"), "click");
  assert.deepEqual(widget.logOutput, ["button:click", "el:click"]);

  widget.clearLog();
  helpers.triggerMouseEvent(widget.getEl("button").firstElementChild, "click");
  assert.deepEqual(widget.logOutput, ["button:click", "el:click"]);

  widget.clearLog();
  helpers.triggerMouseEvent(widget.el, "mousemove");
  assert.deepEqual(widget.logOutput, ["el:mousemove"]);

  widget.clearLog();
  helpers.triggerMouseEvent(
    widget.getEl("button").firstElementChild,
    "mousemove",
  );
  assert.deepEqual(widget.logOutput, ["button>span:mousemove", "el:mousemove"]);

  widget.clearLog();
  helpers.triggerMouseEvent(document.getElementById("fooLink"), "dblclick");
  assert.deepEqual(widget.logOutput, ["#fooLink:dblclick"]);

  widget.clearLog();
  helpers.triggerMouseEvent(document.getElementById("fooLink"), "mouseout");
  assert.deepEqual(widget.logOutput, ["#fooLink:mouseout"]);

  widget.clearLog();
  assert.equal(widget.getWidget("appButton").clicked, false);
  helpers.triggerMouseEvent(widget.getEl("helloWorld"), "mousedown");
  assert.deepEqual(widget.logOutput, ["#helloWorld:mousedown"]);
  assert.equal(widget.getWidget("appButton").clicked, true);
};
