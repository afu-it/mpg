import { z } from "zod";
import { fixedCost, parseFeeShape } from "./fees";

const feeReadBy = (read: (fee: string) => unknown) =>
  z.string().superRefine((fee, ctx) => {
    try {
      read(fee);
    } catch (error) {
      ctx.addIssue({ code: "custom", message: (error as Error).message });
    }
  });

const perSale = feeReadBy(parseFeeShape);
const fixed = feeReadBy(fixedCost);

const publishedRates = z.strictObject({
  fpx: perSale,
  card: perSale,
  card_intl: perSale.optional(),
  ewallet: perSale,
  duitnowqr: perSale,
  bnpl: perSale.optional(),
  setup: fixed,
  monthly: fixed,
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
