var assert = require("assert/strict");

module.exports = function (helpers) {
  var component = helpers.mount(require.resolve("./index"), {
    name: "Frank",
  });
  assert.ok(component.el.innerHTML.includes("Hello FRANK!"));
};
