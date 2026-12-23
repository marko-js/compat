var assert = require("assert/strict");

module.exports = function (helpers) {
  var targetEl = helpers.targetEl;

  var widget = helpers.mount(require.resolve("./index"), {
    name: "Frank",
    messageCount: 10,
  });

  assert.ok(
    targetEl.innerHTML.includes("Hello Frank! You have 10 new messages."),
  );

  widget.setProps({
    name: "John",
    messageCount: 20,
  });
  widget.update();

  assert.ok(
    targetEl.innerHTML.includes("Hello John! You have 20 new messages."),
  );

  widget.setProps({
    name: "Jane",
    messageCount: 30,
  });
  assert.ok(
    targetEl.innerHTML.includes("Hello John! You have 20 new messages."),
  );
  widget.update();

  assert.ok(
    targetEl.innerHTML.includes("Hello Jane! You have 30 new messages."),
  );
};
