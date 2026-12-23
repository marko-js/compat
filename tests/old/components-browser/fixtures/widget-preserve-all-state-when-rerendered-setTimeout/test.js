var assert = require("assert/strict");

module.exports = function (helpers, done) {
  var widget = helpers.mount(require.resolve("./index"), {
    name: "Frank",
    count: 30,
  });

  var targetEl = widget.el;

  setTimeout(function () {
    widget.setState("count", 100);
    widget.update();
    assert.equal(widget.state.count, 100);
    assert.ok(
      targetEl.innerHTML.includes("Hello Frank! You have 100 new messages."),
    );
  }, 100);

  setTimeout(function () {
    widget.setState("count", 200);
    widget.update();
    assert.equal(widget.state.count, 200);
    assert.ok(
      targetEl.innerHTML.includes("Hello Frank! You have 200 new messages."),
    );
    done();
  }, 200);

  setTimeout(function () {
    widget.setState("count", 0);
    widget.update();
    assert.equal(widget.state.count, 0);
    assert.ok(
      targetEl.innerHTML.includes("Hello Frank! You have 0 new messages."),
    );
  }, 0);
};
