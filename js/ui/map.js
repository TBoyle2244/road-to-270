// Shade from a Democratic margin: solid past 10 points, lighter when close.
export function marginColor(m) {
  const a = Math.min(1, 0.25 + Math.abs(m) / 13);
  const rgb = m >= 0 ? '31,87,195' : '200,40,45';
  return `rgba(${rgb},${a.toFixed(2)})`;
}
