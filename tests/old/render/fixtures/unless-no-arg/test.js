var assert = require("assert/strict");

exports.templateData = {};

exports.checkError = function (err) {
  assert.ok(
    err.toString().includes("The <unless> tag requires a condition argument"),
  );
};
