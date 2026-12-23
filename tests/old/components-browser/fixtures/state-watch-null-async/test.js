// see https://github.com/marko-js/marko/issues/556
var assert = require("assert/strict");

module.exports = function (helpers, done) {
  var component = helpers.mount(require.resolve("./index"), {});

  assert.ok(!component.el.innerHTML.includes("FATAL ERROR"));

  helpers.triggerEvent(component.getEl(), "submit");

  setTimeout(function () {
    assert.ok(component.el.innerHTML.includes("FATAL ERROR"));
    done();
  }, 100);
};
