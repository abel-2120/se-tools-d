function isPassing(score) {
  if (typeof score !== "number" || Number.isNaN(score)) {
    throw new Error("Score must be a valid number");
  }
  return score >= 50;
}

module.exports = { isPassing };
