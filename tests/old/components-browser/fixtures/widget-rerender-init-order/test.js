var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {
    version: 0,
  });

  assert.deepEqual(window.rerenderInitOrder, ["childB", "childA", "parent"]);

  window.rerenderInitOrder = [];

  widget.setState("version", 1);
  widget.update();

  // console.log('ACTUAL ORDER: ', window.rerenderInitOrder);
  assert.deepEqual(window.rerenderInitOrder, ["childB", "childA", "parent"]);

  window.rerenderInitOrder = null;
};
