var assert = require("assert/strict");

module.exports = function (helpers, done) {
  var widget = helpers.mount(require.resolve("./index"), {});

  assert.equal(widget.$().attr("class"), "app-jquery-proxy");
  assert.equal(widget.$("#foo").html(), "foo");
  assert.equal(widget.$("#fooText").html(), "fooText");
  assert.equal(widget.$("#foo-text").html(), "foo-text");
  assert.equal(widget.$("#ul li").length, 3);
  assert.equal(widget.$("button").html(), "Test Button");
  assert.equal(widget.$("li", "ul").length, 3);

  widget.$(function () {
    done();
  });
};
