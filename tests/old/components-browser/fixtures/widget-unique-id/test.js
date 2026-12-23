var assert = require("assert/strict");

module.exports = function (helpers) {
  var widgets = [];

  function renderWidget() {
    var widget = helpers.mount(require.resolve("./index"), {});
    widgets.push(widget);
  }

  renderWidget();
  renderWidget();
  renderWidget();

  var ids = {};
  widgets.forEach(function (widget) {
    ids[widget.id] = true;
  });

  assert.equal(widgets.length, 3);
  assert.equal(Object.keys(ids).length, widgets.length);
};
