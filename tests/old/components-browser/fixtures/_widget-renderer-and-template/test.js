var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {
    name: "Frank",
  });
  var targetEl = widget.el.parentNode;
  assert.ok(targetEl.innerHTML.includes("Frank"));
  widget.setName("John");
  assert.ok(targetEl.innerHTML.includes("John"));
  assert.ok(!targetEl.innerHTML.includes("Frank"));

  widget.rerender({
    name: "Jane",
  });

  assert.ok(targetEl.innerHTML.includes("Jane"));
};
