var assert = require("assert/strict");

module.exports = function (helpers) {
  var previousSibling = document.createElement("div");
  helpers.targetEl.appendChild(previousSibling);

  var widget = helpers.mount(require.resolve("./index"), {
    label: "Foo",
  });

  var nextSibling = document.createElement("div");
  helpers.targetEl.appendChild(nextSibling);

  assert.equal(widget.el.previousElementSibling, previousSibling);
  assert.equal(widget.el.nextElementSibling, nextSibling);

  var parentNode = widget.el.parentNode;

  assert.equal(widget.el.innerHTML.trim(), "Foo");

  // var oldEl = widget.el;

  widget.rerender({
    label: "Bar",
  });

  assert.equal(widget.el.innerHTML.trim(), "Bar");

  assert.equal(widget.el.parentNode, parentNode);

  assert.equal(helpers.targetEl.children.length, 3);
  assert.equal(helpers.targetEl.children[0], previousSibling);
  assert.equal(helpers.targetEl.children[1], widget.el);
  assert.equal(helpers.targetEl.children[2], nextSibling);
};

module.exports.skip_hydrate = "a split widget cannot re-render when hydrated";
