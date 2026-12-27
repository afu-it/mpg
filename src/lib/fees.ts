export interface FeeShape {
  pct: number;
  fixed: number;
  floor: number;
  known: boolean;
  indicative: boolean;
}

const UNKNOWN: FeeShape = { pct: 0, fixed: 0, floor: 0, known: false, indicative: false };

export const REF_TICKET = 100;

export const CHANNEL_WEIGHTS = { fpx: 0.5, card: 0.3, ewallet: 0.2 } as const;

export function parseFeeShape(value: string): FeeShape {
  if (!value) return { ...UNKNOWN };
  let s = value.trim();
  if (!s) return { ...UNKNOWN };

  const indicative = /\*/.test(s);
  s = s.replace(/\*/g, " ").trim();

  if (/contact|quote|n\/a/i.test(s) || s === "—" || s === "-") return { ...UNKNOWN };

  let pct = 0;
  const range = s.match(/([\d.]+)\s*%\s*[-–—]\s*([\d.]+)\s*%/);
  if (range) {
    pct = (parseFloat(range[1]) + parseFloat(range[2])) / 2;
  } else {
    const pctMatch = s.match(/([\d.]+)\s*%/);
    if (pctMatch) pct = parseFloat(pctMatch[1]);
  }

  let fixed = 0;
  let floor = 0;

  if (pct > 0) {
    const additive = s.match(/\+\s*RM\s*([\d.]+)/i) || s.match(/RM\s*([\d.]+)\s*\+/i);
    const floorMatch = s.match(/(?:\/|\bor\b|\bmin\b)\s*RM\s*([\d.]+)/i);
    if (additive) fixed = parseFloat(additive[1]);
    else if (floorMatch) floor = parseFloat(floorMatch[1]);
  } else {
    const rm = s.match(/RM\s*([\d.]+)/i);
    if (!rm) return { ...UNKNOWN };
    fixed = parseFloat(rm[1]);
  }

  return { pct, fixed, floor, known: true, indicative };
}

export function effectiveCost(shape: FeeShape, ticket: number): number {
  if (!shape.known) return Infinity;
  const pctCost = (ticket * shape.pct) / 100;
  return Math.max(pctCost, shape.floor) + shape.fixed;
}

export function effectiveCostAt(value: string, ticket: number): number {
  return effectiveCost(parseFeeShape(value), ticket);
}

export function gatewayCost(
  fees: { fpx?: string; card?: string; ewallet?: string },
  ticket: number = REF_TICKET,
): { rankable: boolean; cost: number } {
  const fpx = parseFeeShape(fees.fpx ?? "");
  const card = parseFeeShape(fees.card ?? "");
  const ewallet = parseFeeShape(fees.ewallet ?? "");
  const ok = (s: FeeShape) => s.known && !s.indicative;
  const fpxOk = ok(fpx);
  const cardOk = ok(card);
  const ewOk = ok(ewallet);

  const eligible = (fpxOk && (cardOk || ewOk)) || (cardOk && ewOk);
  if (!eligible) return { rankable: false, cost: Infinity };

  let weight = 0;
  let weighted = 0;
  if (fpxOk) { weight += CHANNEL_WEIGHTS.fpx; weighted += CHANNEL_WEIGHTS.fpx * effectiveCost(fpx, ticket); }
  if (cardOk) { weight += CHANNEL_WEIGHTS.card; weighted += CHANNEL_WEIGHTS.card * effectiveCost(card, ticket); }
  if (ewOk) { weight += CHANNEL_WEIGHTS.ewallet; weighted += CHANNEL_WEIGHTS.ewallet * effectiveCost(ewallet, ticket); }

  return { rankable: true, cost: weighted / weight };
}
