export function parseSettlementDays(value: string): number | null {
  const v = value.trim();
  if (!v || v === "—" || /contact sales/i.test(v)) return null;
  if (v.includes("*")) return null;

  const days: number[] = [];

  for (const m of v.matchAll(/[TW]\s*\+\s*(\d+)/gi)) days.push(Number(m[1]));

  for (const m of v.matchAll(/(\d+)(?:\s*(?:-|–|to)\s*(\d+))?\s*(?:business|working)\s+days?/gi)) {
    days.push(Number(m[2] ?? m[1]));
  }

  if (/next (?:business |working )?day/i.test(v)) days.push(1);
  if (/same[\s-]day|instant|real[\s-]?time/i.test(v) && days.length === 0) days.push(0);

  if (/weekly/i.test(v)) days.push(/\d+\s*x\s*weekly/i.test(v) ? 3 : 7);

  if (days.length === 0) return null;
  return Math.max(...days);
}
