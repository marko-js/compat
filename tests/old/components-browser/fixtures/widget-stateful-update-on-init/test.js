var assert = require("assert/strict");

module.exports = function (helpers, done) {
  var widget = helpers.mount(require.resolve("./index"));
  setTimeout(function () {
    assert.ok(widget.el.innerHTML.includes("Mounted: true"));
    done();
  });
};
