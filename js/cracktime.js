export function estimateCrackTime(password) {
  const guessesPerSecond = 1e9
  const charsetSizes = 95
  const combinations = Math.pow(charsetSizes, password.length);

  const seconds = combinations / guessesPerSecond;
  const years = seconds / 31536000;

  return years < 1
    ? "Menos de um ano"
    : `${years.toFixed(1)} anos`;
}
