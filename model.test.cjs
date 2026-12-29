const test = require("node:test");
const assert = require("node:assert/strict");
const { reserve, verify } = require("./model.js");
test("reservation preview trims the title and handles singular and plural", () => {
  assert.equal(reserve(" Paper lanterns ", 3), "Paper lanterns · 3 seats reserved");
  assert.equal(reserve("Ink", 1), "Ink · 1 seat reserved");
});
test("invalid inputs do not produce a success receipt", () => {
  assert.match(reserve("   ", 1), /title/);
  for (const n of [0, 7, 1.5, NaN]) assert.match(reserve("Ink", n), /whole number/);
});
test("a missing or unexpected receipt fails the exact local check", () => {
  assert.equal(verify("", ""), false);
  assert.equal(verify("Ink · 2 seats reserved", reserve("Ink", 3)), false);
  assert.equal(verify("Ink · 2 seats reserved", reserve("Ink", 2)), true);
});
