var assert = require("assert/strict");

module.exports = function (helpers) {
  var widgetsLookup = {};
  window.addWidget = function (name, widget) {
    var widgets = widgetsLookup[name] || (widgetsLookup[name] = []);
    widgets.push(widget);
  };

  var widget = helpers.mount(require.resolve("./index"), {});

  assert.equal(widgetsLookup["app-nested-widget-bind/foo"].length, 1);
  assert.equal(widgetsLookup["app-nested-widget-bind/bar"].length, 1);

  assert.equal(widgetsLookup["app-nested-widget-bind/foo"][0], widget);

  delete window.addWidget;
};

module.exports.fails = true;
