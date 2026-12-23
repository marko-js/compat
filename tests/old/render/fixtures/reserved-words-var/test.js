var assert = require("assert/strict");

exports.templateData = {
  short: "short",
};

exports.checkError = function (e) {
  assert.equal(Array.isArray(e.errors), true);
  assert.equal(e.errors.length, 1);

  var message = e.toString();
  assert.ok(message.includes("template.marko:1:0"));
  assert.ok(message.includes("Invalid JavaScript variable name: short"));
};

exports.fails = true;
