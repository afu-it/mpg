import { z } from "zod";

const publishedRates = z.strictObject({
  fpx: z.string(),
  card: z.string(),
  card_intl: z.string().optional(),
  ewallet: z.string(),
  duitnowqr: z.string(),
  bnpl: z.string().optional(),
  setup: z.string(),
  monthly: z.string(),
});

export const seenOn = { source: z.url(), checked: z.iso.date() };

export const rateCards = z.array(publishedRates.partial().extend(seenOn)).min(1);

export function mergeRateCards(cards: z.output<typeof rateCards>, ctx: z.RefinementCtx) {
  const fees: Record<string, string | undefined> = {};
  for (const name of publishedRates.keyof().options) {
    const [card, repeat] = cards.filter((c) => c[name] !== undefined);
    if (card) fees[name] = card[name];
    if (repeat) ctx.addIssue({ code: "custom", path: ["fees", cards.indexOf(repeat), name], message: `${name} is already on another rate card` });
  }
  const complete = publishedRates.safeParse(fees);
  for (const issue of complete.error?.issues ?? []) ctx.addIssue({ code: "custom", path: ["fees", ...issue.path], message: "no rate card has this fee" });
  return {
    fees: complete.data ?? z.NEVER,
    sources: cards.map(({ source, checked }) => ({ source, checked })),
    source: cards[0].source,
    verified_date: cards.map((card) => card.checked).sort()[0],
  };
}
