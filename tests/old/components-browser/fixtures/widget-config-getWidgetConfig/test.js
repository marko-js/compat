var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {
    name: "Frank",
  });

  assert.deepEqual(widget.config, {
    string: "Frank",
    number: 12,
    boolean: true,
    complex: {
      a: '<"hello">',
      b: "test",
    },
  });
};
