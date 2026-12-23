var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});

  var oldButton1Widget = widget.getWidget("button1");
  var oldButton2Widget = widget.getWidget("button2");
  var oldButton1El = oldButton1Widget.el;
  var oldButton2El = widget.getEl("button2");

  assert.equal(widget.getWidget("button1").el.innerHTML, "normal");

  var self = widget;

  self.setButtonSize("small");
  self.rerender();

  var newButton1El = widget.getWidget("button1").el;
  var newButton2El = widget.getEl("button2");

  // // Both button widgets should be reused
  assert.equal(widget.getWidget("button1"), oldButton1Widget);
  assert.equal(widget.getWidget("button2"), oldButton2Widget);

  assert.equal(widget.getWidget("button1").el.innerHTML, "small");

  // // State changed for button1 so it should have a new el
  // // since it re-renders to update its view
  // console.log('newButton1El: ', newButton1El);
  assert.equal(newButton1El === oldButton1El, true);

  //
  // // State didn't change for button2 so it should be the same el
  assert.equal(newButton2El, oldButton2El);
};
