var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});

  var contentWidget = widget.renderIntoIframe();
  assert.equal(contentWidget.getEl("input").value, "test");

  assert.equal(contentWidget.getWidget("more").getValue(), "hello");
};
