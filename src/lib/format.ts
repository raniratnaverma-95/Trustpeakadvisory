export function formatINR(value: number): string {
  return '₹' + Math.round(value).toLocaleString('en-IN');
}

export function formatLakhCrore(value: number): string {
  if (value >= 10000000) {
    const cr = value / 10000000;
    return `₹${cr % 1 === 0 ? cr : cr.toFixed(2)} crore`;
  }
  if (value >= 100000) {
    const lakh = value / 100000;
    return `₹${lakh % 1 === 0 ? lakh : lakh.toFixed(2)} lakh`;
  }
  return formatINR(value);
}
