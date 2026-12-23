var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), { name: "Frank" });

  assert.ok(widget.el.innerHTML.includes("Hello Frank!"));

  widget.setName("Jane");
  widget.update();

  assert.ok(widget.el.innerHTML.includes("Hello Jane!"));
};
