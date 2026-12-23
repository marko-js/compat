var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {
    fields: [
      {
        value: "name",
        label: "Name",
      },
      {
        value: "age",
        label: "Age",
      },
    ],
  });

  var inputs = [];

  for (var i = 0; i < 2; i++) {
    inputs.push(widget.getEl("field[" + i + "]"));
  }

  assert.equal(inputs.length, 2);
  assert.equal(inputs[0].value, "name");
};
