var assert = require("assert/strict");

module.exports = function (helpers, done) {
  var widget = helpers.mount(require.resolve("./index"), {
    size: "large",
    label: "Initial Label",
  });

  widget.onUpdate = function () {
    assert.ok(widget.el.className.includes("small"));
    done();
  };

  assert.ok(widget.el.className.includes("large"));
  widget.setSize("small");
  assert.ok(!widget.el.className.includes("small"));
};
