var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});

  var el = widget.el;
  var originalH1Html = el.querySelector("h1").innerHTML;

  assert.ok(el.innerHTML.includes("alert alert-success"));

  // The inner HTML for the H1 should not change since only the body content changed
  widget.setAlertMessage("Hello Universe");
  widget.update();

  assert.equal(el.querySelector("h1").innerHTML, originalH1Html);
  assert.ok(el.querySelector("h1").innerHTML.includes("success"));
  assert.ok(
    el.querySelector(".alert").className.includes("alert alert-success"),
  );

  // The inner HTML for the H1 should change since the state of the alert widget changed
  widget.setAlertType("failure");
  widget.update();

  assert.notEqual(el.querySelector("h1").innerHTML, originalH1Html);
  assert.ok(el.querySelector("h1").innerHTML.includes("failure"));
  assert.ok(
    el.querySelector(".alert").className.includes("alert alert-failure"),
  );
};
