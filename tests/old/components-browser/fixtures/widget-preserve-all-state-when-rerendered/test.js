var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {
    name: "Frank",
    count: 30,
  });

  var targetEl = widget.el;

  assert.ok(
    targetEl.innerHTML.includes("Hello Frank! You have 30 new messages."),
  );
  assert.ok(targetEl.innerHTML.includes("foo: bar"));
  assert.ok(targetEl.innerHTML.includes("hello: world"));
  assert.equal(widget.state.name, "Frank");
  assert.equal(widget.state.count, 30);

  widget.setState("name", "John");
  widget.update();

  assert.ok(
    targetEl.innerHTML.includes("Hello John! You have 30 new messages."),
  );
  assert.ok(targetEl.innerHTML.includes("foo: bar"));
  assert.ok(targetEl.innerHTML.includes("hello: world"));
  assert.equal(widget.state.name, "John");
  assert.equal(widget.state.count, 30);
};
