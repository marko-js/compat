var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {
    colors: ["red", "green", "blue"],
  });

  var liEls = widget.el.querySelectorAll("li");

  helpers.triggerMouseEvent(liEls[0], "click");
  assert.equal(widget.color, "red");

  helpers.triggerMouseEvent(liEls[1], "click");
  assert.equal(widget.color, "green");

  helpers.triggerMouseEvent(liEls[2], "click");
  assert.equal(widget.color, "blue");
};
