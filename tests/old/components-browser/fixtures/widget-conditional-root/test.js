var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {
    interactive: true,
  });

  assert.ok(widget.el instanceof HTMLButtonElement);

  widget.setState("interactive", false);
  widget.update();

  assert.equal(widget.el, undefined);

  widget.setState("interactive", true);
  widget.update();

  assert.ok(widget.el instanceof HTMLButtonElement);
};
