interface DecimalLike {
  toNumber(): number;
}

function isDecimalLike(val: unknown): val is DecimalLike {
  return (
    typeof val === 'object' &&
    val !== null &&
    typeof (val as any).toNumber === 'function'
  );
}

export function toNumberDecimal(value: unknown): number {
  if (value == null) return 0;
  if (typeof value === 'number') return value;
  if (isDecimalLike(value)) {
    try {
      return value.toNumber();
    } catch {
      return Number(value) || 0;
    }
  }
  const n = Number(value);
  return Number.isNaN(n) ? 0 : n;
}

export function formatYMD(date: Date | string | null | undefined): string {
  if (!date) return '';
  const d = typeof date === 'string' ? new Date(date) : date;
  if (Number.isNaN(d.getTime())) return '';
  return d.toISOString().slice(0, 10);
}
