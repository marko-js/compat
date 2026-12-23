var assert = require("assert/strict");

module.exports = function (helpers) {
  var widget = helpers.mount(require.resolve("./index"), {});

  function getTimestamps() {
    return {
      preserveId: widget.getEl("preserve").getAttribute("data-renderId"),
      preserveIdBody: widget.getEl("preserve").innerHTML,
      preserveBodyId: widget
        .getEl("preserveBody")
        .getAttribute("data-renderId"),
      preserveBodyIdBody: widget.getEl("preserveBody").innerHTML,
      widgetId: widget.getWidget("widget").state.name,
      preserveClass: widget.el
        .querySelector(".preserve")
        .getAttribute("data-renderId"),
      preserveClassBody: widget.el.querySelector(".preserve").innerHTML,
      preserveBodyClass: widget.el
        .querySelector(".preserve-body")
        .getAttribute("data-renderId"),
      preserveBodyClassBody:
        widget.el.querySelector(".preserve-body").innerHTML,
      widgetClass: require("marko-widgets").getWidgetForEl(
        widget.el.querySelector(".widget-no-id"),
      ).state.name,
    };
  }

  var renderId = 10;

  widget.rerender({
    preserveCondition: true,
    renderId: renderId,
  });

  var timestamps = getTimestamps();
  assert.equal(timestamps.preserveId, "0");
  assert.equal(timestamps.preserveIdBody, "0");
  assert.equal(timestamps.preserveBodyId, "10");
  assert.equal(timestamps.preserveBodyIdBody, "0");
  assert.equal(timestamps.widgetId, "0");
  assert.equal(timestamps.preserveClass, "0");
  assert.equal(timestamps.preserveClassBody, "0");
  assert.equal(timestamps.preserveBodyClass, "10");
  assert.equal(timestamps.preserveBodyClassBody, "0");
  assert.equal(timestamps.widgetClass, "0");

  //
  //
  //
  // checkChildrenMatch(newEls1.preserveBodyEl1Children, origEls.preserveBodyEl1Children);
  // checkChildrenMatch(newEls1.preserveBodyEl2Children, origEls.preserveBodyEl2Children);
  //

  renderId = 100;

  // Do not preserve
  widget.rerender({
    preserveCondition: false,
    renderId: renderId,
  });

  timestamps = getTimestamps();
  assert.equal(timestamps.preserveId, "100");
  assert.equal(timestamps.preserveIdBody, "100");
  assert.equal(timestamps.preserveBodyId, "100");
  assert.equal(timestamps.preserveBodyIdBody, "100");
  assert.equal(timestamps.widgetId, "100");
  assert.equal(timestamps.preserveClass, "100");
  assert.equal(timestamps.preserveClassBody, "100");
  assert.equal(timestamps.preserveBodyClass, "100");
  assert.equal(timestamps.preserveBodyClassBody, "100");
  assert.equal(timestamps.widgetClass, "100");
};
