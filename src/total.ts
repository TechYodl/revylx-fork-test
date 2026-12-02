export interface Line {
  price: number;
  qty: number;
}

export function total(lines: Line[]): number {
  let sum = 0;
  for (const l of lines) sum += l.price * l.qty;
  return sum;
}

export function median(values: number[]): number {
  const s = [...values].sort();
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}
