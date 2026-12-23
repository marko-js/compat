var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {
    showSimple: true,
  });

  var simple = widget.getWidget("simple");
  var simpleDestroyed = false;

  simple.onDestroy = function () {
    simpleDestroyed = true;
  };

  assert.equal(simple != null, true);

  widget.setProps({
    showSimple: false,
  });
  widget.update();

  assert.equal(simpleDestroyed, true);
  assert.equal(simple.isDestroyed(), true);

  assert.equal(widget.getWidget("simple") == null, true);
};
