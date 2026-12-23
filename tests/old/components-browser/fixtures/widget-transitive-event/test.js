var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});

  assert.notEqual(window.transitiveHandled, true);

  var el = widget.el;
  var button = el.querySelector("button");

  button.click();

  assert.equal(window.transitiveHandled, true);
};
