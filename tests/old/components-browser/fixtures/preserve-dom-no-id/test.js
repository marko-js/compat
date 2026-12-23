var assert = require("assert/strict");

module.exports = function (helpers) {
  var counter = 0;

  var widget = helpers.mount(require.resolve("./index"), {
    counter: counter,
  });

  assert.equal(widget.el.querySelector(".unpreserved-counter").innerHTML, "0");
  assert.equal(
    widget.el.querySelector(".preserve").getAttribute("data-counter"),
    "0",
  );
  assert.equal(widget.el.querySelector(".preserved-counter").innerHTML, "0");

  widget.rerender({
    counter: ++counter,
  });

  assert.equal(widget.el.querySelector(".unpreserved-counter").innerHTML, "1");
  assert.equal(
    widget.el.querySelector(".preserve").getAttribute("data-counter"),
    "0",
  );
  assert.equal(widget.el.querySelector(".preserved-counter").innerHTML, "0");
};
