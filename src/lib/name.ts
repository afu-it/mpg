export function splitName(name: string): { base: string; note: string } {
  const m = name.match(/^(.+?)\s+(\(.+\).*)$/);
  if (m) return { base: m[1], note: m[2] };
  return { base: name, note: "" };
}

export function stripParens(value: string): string {
  const out = value
    .replace(/\s*\([^()]*\)/g, "")
    .replace(/\s+([,;])/g, "$1")
    .replace(/\s{2,}/g, " ")
    .trim();
  return out || value;
}
