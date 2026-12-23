var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});

  var helloEl = widget.getEl("hello");
  assert.equal(helloEl.innerHTML, "Hello Joe!");

  widget.el.style.border = "1px solid red";
  widget.el.className = "foo";

  widget.el.querySelector("a").href = "http://www.foo.com/";

  widget.getEl("hello2").removeAttribute("class");

  widget.setState("name", "Frank");
  widget.update();

  assert.equal(helloEl.innerHTML, "Hello Frank!");
  assert.equal(widget.getEl("hello2").getAttribute("class"), null);

  // Make sure the preserved attributes did not change
  assert.equal(widget.el.style.border, "1px solid red");
  assert.equal(widget.el.className, "foo");
  assert.equal(widget.el.querySelector("a").href, "http://www.foo.com/");
};
