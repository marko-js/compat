var assert = require("assert/strict");

exports.templateData = {};

exports.checkError = function (e) {
  var message = e.toString();
  assert.ok(message.includes("The <include(...)> tag must have an argument"));
};
