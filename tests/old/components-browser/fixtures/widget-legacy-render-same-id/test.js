var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {
    label: "Foo",
  });

  var oldId = widget.id;

  widget.rerender({
    label: "Bar",
  });

  assert.equal(widget.id, oldId);
};

module.exports.skip_hydrate = "a split widget cannot re-render when hydrated";
