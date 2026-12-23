var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {
    includeWidget: false,
  });

  assert.equal(widget == null, true);

  assert.ok(helpers.targetEl.innerHTML.includes("[app-conditional-widget]"));

  widget = helpers.mount(require.resolve("./index"), {
    includeWidget: true,
  });

  assert.equal(widget != null, true);
};
