var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {
    name: "Frank",
  });

  const expectedConfig = [
    "getInitialProps",
    "getInitialState",
    "getTemplateData",
    "getWidgetConfig",
  ];

  if (helpers.isHydrate) {
    expectedConfig.push("getTemplateData");
  }

  assert.deepEqual(widget.config, expectedConfig);
};
