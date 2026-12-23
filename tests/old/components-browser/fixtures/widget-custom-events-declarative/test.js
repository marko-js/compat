var assert = require("assert/strict");
var pubsub = require("../../../utils/pubsub");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});

  var received1 = [];
  var received2 = [];

  widget.handleTestEvent1 = function () {
    received1.push({
      args: arguments,
      widget: arguments[arguments.length - 1],
    });
  };

  widget.handleTestEvent2 = function () {
    received2.push({
      args: arguments,
      widget: arguments[arguments.length - 1],
    });
  };

  widget.getWidget("customEvents").emitTestEvent1();
  assert.equal(received1.length, 1);
  assert.equal(received1[0].args.length, 3); // ['a', 'b', sourceWidget]
  assert.equal(received1[0].widget, widget.getWidget("customEvents"));

  pubsub.channel("customEvents-" + widget.id).emit("emitTestEvent2");

  assert.equal(received1.length, 1);
  assert.equal(received2.length, 1);

  assert.equal(received2[0].args.length, 1); // [sourceWidget]
  assert.equal(typeof received2[0].widget, "object");
};
