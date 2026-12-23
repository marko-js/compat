var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});

  assert.deepEqual(widget.config, {
    string: "world",
    number: 12,
    boolean: true,
    complex: {
      a: '<"hello">',
      b: "test",
    },
  });
};
