function calculatePercentage(numerator, denominator) {
  if (numerator === 0 || denominator === 0) {
    // return "Cannot calculate percentage when one of the values is 0.";
    return 0;
  }

  const percentage = (numerator / denominator) * 100;

  return Math.round(percentage);
}

export default calculatePercentage;
