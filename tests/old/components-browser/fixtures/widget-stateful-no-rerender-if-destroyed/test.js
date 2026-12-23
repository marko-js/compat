var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {
    size: "large",
    label: "Initial Label",
  });

  assert.ok(widget.el.className.includes("large"));

  widget.destroy();

  assert.equal(widget.update(), undefined);
};
