export interface FeeShape {
  pct: number;
  fixed: number;
  floor: number;
  cap: number;
  known: boolean;
  indicative: boolean;
}

const UNKNOWN: FeeShape = { pct: 0, fixed: 0, floor: 0, cap: Infinity, known: false, indicative: false };

export const REF_TICKET = 100;

export const CHANNEL_WEIGHTS = { fpx: 0.5, card: 0.3, ewallet: 0.2 } as const;

const UNPUBLISHED = /^(?:—|Contact sales|Interchange\+\+)?$/i;

const NUMBER = String.raw`\d+(?:,\d{3})*(?:\.\d+)?`;
const RATE = String.raw`${NUMBER}\s*%(?:\s*[-–—]\s*${NUMBER}\s*%)?`;
const SUM = String.raw`(?:${RATE}|(?:RM|USD)\s*${NUMBER})(?:\s*\+\s*(?:${RATE}|(?:RM|USD)\s*${NUMBER}))*`;
const CASE = String.raw`(?:\s+(?:credit|debit)\b|\s*\((?:B2[BC]|[^()\d])+\))`;

const FEE_PER_SALE = new RegExp(
  [
    String.raw`^(?:from\s+)?(?<sum>${SUM})`,
    String.raw`(?:\s*(?:/|or)\s*RM\s*(?<orAtLeast>${NUMBER}))?`,
    String.raw`(?:\s*\(min RM\s*(?<min>${NUMBER})\))?`,
    String.raw`(?:\s*\(max RM\s*(?<max>${NUMBER})\))?`,
    String.raw`${CASE}*(?:\s*\(${NUMBER}%\s[^()%]+\))?`,
    String.raw`(?:\s*[/,]\s*${SUM}${CASE}+)*$`,
  ].join(""),
  "i",
);

const NOTE = String.raw`\s*\((?:RM\s*${NUMBER} waived|normally RM\s*${NUMBER}|waived if GTV > RM\s*${NUMBER}|(?:1st year|year \d|[^()\d])+)\)`;

const FIXED_FEE = new RegExp(
  [
    String.raw`^(?:from\s+)?(?:Free|RM\s*(?<charge>${NUMBER}))(?:/month|(?<yearly>/(?:year|yr)))?(?:\s+promo)?`,
    String.raw`(?<waived>\s*\(waived(?: during promo)?\))?(?:${NOTE})*`,
    String.raw`(?:\s*[;–-]\s*(?:up to\s+)?RM\s*${NUMBER}(?:/year)?(?:${NOTE})*)*$`,
  ].join(""),
  "i",
);

const amount = (text: string) => Number(text.replaceAll(",", ""));
const total = (amounts: number[]) => amounts.reduce((sum, each) => sum + each, 0);

function middleRate(rate: string): number {
  const ends = rate.split(/[-–—]/).map((end) => amount(end.replace("%", "")));
  return total(ends) / ends.length;
}

export function parseFeeShape(value: string): FeeShape {
  const text = value.replace("*", "").trim();
  if (UNPUBLISHED.test(text)) return UNKNOWN;

  const fee = FEE_PER_SALE.exec(text)?.groups;
  const parts = fee?.sum.split("+").map((part) => part.trim()) ?? [];
  const rates = parts.filter((part) => part.endsWith("%"));
  const floor = fee?.orAtLeast ?? fee?.min;
  if (!fee || (!rates.length && (floor ?? fee.max))) throw new Error(`cannot work out a cost from all of "${value}"`);
  if (parts.some((part) => /^USD/i.test(part))) return UNKNOWN;

  return {
    pct: total(rates.map(middleRate)),
    fixed: total(parts.filter((part) => !rates.includes(part)).map((part) => amount(part.replace(/^RM/i, "")))),
    floor: amount(floor ?? "0"),
    cap: fee.max ? amount(fee.max) : Infinity,
    known: true,
    indicative: value.includes("*"),
  };
}

export function fixedCost(value: string): number {
  const text = value.replace("*", "").trim();
  if (UNPUBLISHED.test(text)) return Infinity;

  const fee = FIXED_FEE.exec(text)?.groups;
  if (!fee) throw new Error(`cannot work out a cost from all of "${value}"`);
  if (fee.waived) return 0;
  return amount(fee.charge ?? "0") / (fee.yearly ? 12 : 1);
}

export function effectiveCost(shape: FeeShape, ticket: number): number {
  if (!shape.known) return Infinity;
  const pctCost = (ticket * shape.pct) / 100;
  return Math.min(Math.max(pctCost, shape.floor), shape.cap) + shape.fixed;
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
