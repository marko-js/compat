var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});
  assert.equal(widget.fooClicked, false);
  assert.equal(widget.barClicked, false);

  helpers.triggerClick(widget.getEl("foo"));
  assert.equal(widget.fooClicked, true);
  assert.equal(widget.barClicked, false);

  helpers.triggerClick(widget.getEl("bar"));
  assert.equal(widget.fooClicked, true);
  assert.equal(widget.barClicked, true);
};
