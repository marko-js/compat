var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {
    name: "Frank",
    messageCount: 30,
  });

  assert.ok(widget.el.innerHTML.includes("Frank"));
  assert.ok(widget.el.innerHTML.includes("30"));

  widget.setName("John");
  widget.update();

  assert.ok(!widget.el.innerHTML.includes("John"));
  assert.ok(widget.el.innerHTML.includes("Frank"));
  assert.ok(widget.el.innerHTML.includes("30"));
};
