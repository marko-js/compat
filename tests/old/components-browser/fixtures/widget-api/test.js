var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});
  assert.equal(typeof widget.id, "string");
  assert.equal(typeof widget.emit, "function");
  assert.equal(typeof widget.on, "function");
  assert.equal(typeof widget.once, "function");
  assert.equal(typeof widget.subscribeTo, "function");
  assert.equal(typeof widget.getElId, "function");
  assert.equal(typeof widget.elId, "function");
  assert.equal(typeof widget.getEl, "function");
  assert.equal(typeof widget.destroy, "function");
  assert.equal(typeof widget.isDestroyed, "function");
  assert.equal(typeof widget.rerender, "function");
  assert.equal(typeof widget.appendTo, "function");
  assert.equal(typeof widget.replace, "function");
  assert.equal(typeof widget.replaceChildrenOf, "function");
  assert.equal(typeof widget.insertBefore, "function");
  assert.equal(typeof widget.insertAfter, "function");
  assert.equal(typeof widget.prependTo, "function");
  assert.equal(typeof widget.ready, "function");
  assert.equal(typeof widget.$, "function");
};
