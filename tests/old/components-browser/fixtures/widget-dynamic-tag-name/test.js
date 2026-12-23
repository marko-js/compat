var assert = require("assert/strict");

module.exports = function (helpers) {
  function renderWidget(rootTagName) {
    var widget = helpers.mount(require.resolve("./index"), {
      rootTagName: rootTagName,
    });
    return widget;
  }

  var widgetDiv = renderWidget("div");
  var widgetSpan = renderWidget("span");

  assert.equal(widgetDiv.el.nodeName, "DIV");
  assert.equal(widgetSpan.el.nodeName, "SPAN");
};
