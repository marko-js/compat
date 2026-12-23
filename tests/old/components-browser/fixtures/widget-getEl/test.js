var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});
  assert.equal(widget.getEl("foo").className, "foo");
  assert.equal(widget.getEl("bar").className, "bar");
  assert.equal(widget.getEl("foo-bar").className, "foo-bar");
};
