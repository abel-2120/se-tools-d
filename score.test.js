const { isPassing } = require("./score");

test("returns true for score 50 or above", () => {
  expect(isPassing(50)).toBe(true);
  expect(isPassing(85)).toBe(true);
});

test("returns false for score below 50", () => {
  expect(isPassing(49)).toBe(false);
});
