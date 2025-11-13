export function roundStars(rating) {
  if (!rating || typeof rating !== 'number') {
    return [0, false];
  }
  const parts = rating.toFixed(1).split('.');
  const minor = parseInt(parts[1], 10);
  let fullStarCount = parseInt(parts[0], 10);
  let hasHalfStar = false;
  if (minor >= 3 && minor <= 7) {
    hasHalfStar = true;
  } else if (minor > 7) {
    fullStarCount++;
  }
  return [fullStarCount, hasHalfStar];
}
//# sourceMappingURL=star-rating-calculator.js.map