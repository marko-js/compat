var assert = require("assert/strict");

module.exports = function (helpers) {
  var states = {
    original: {
      heading: "original colors",
      message: "These are primary colors!",
      colors: ["red", "green", "blue"],
    },
    new: {
      heading: "new colors",
      colors: ["orange", "yellow", "purple"],
    },
  };

  var widget = helpers.mount(require.resolve("./index"), states.original);

  assert.equal(widget.state.heading, states.original.heading);
  assert.equal(widget.state.message, states.original.message);
  assert.deepEqual(widget.state.colors, states.original.colors);

  widget.replaceState(states.new);
  widget.update();

  assert.equal(widget.state.heading, states.new.heading);
  assert.equal(widget.state.message, states.new.message); // undefined
  assert.deepEqual(widget.state.colors, states.new.colors);
};
