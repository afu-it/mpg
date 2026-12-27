import { describe, expect, it } from "vitest";
import { gatewayFiles } from "./content-files";
import { effectiveCostAt } from "./fees";

const PER_SALE = ["fpx", "card", "card_intl", "ewallet", "duitnowqr", "bnpl"] as const;
const FIGURE = /(?<=(?:RM|USD)\s?)\d+(?:\.\d+)?|\d+(?:\.\d+)?(?=\s?%)/g;
const SALES = [1, 100, 10_000];

const figuresThatChangeNothing = (fee: string) =>
  [...fee.matchAll(FIGURE)]
    .filter(({ 0: figure, index }) => {
      const raised = fee.slice(0, index) + (Number(figure) + 1) + fee.slice(index + figure.length);
      return SALES.every((sale) => effectiveCostAt(raised, sale) === effectiveCostAt(fee, sale));
    })
    .map(([figure]) => figure);

const SHOWN_BUT_NOT_COUNTED = {
  "RM1.00 (B2C), RM1.50 (B2B)": ["1.50"],
  "1.5% credit / 1.0% debit (local)": ["1.0"],
  "3.00% credit / 2.60% debit (Basic)": ["2.60"],
  "1.4% (SPayLater) / 5.3% (Atome)": ["5.3"],
  "4.5% (5% for 3-mo plans)": ["5"],
  "From 3.5% (0% IPP)": ["0"],
  "5.00% + USD0.30 (Basic)": ["5.00", "0.30"],
};

describe("every figure in a fee per sale", () => {
  it("changes the cost, or is listed above as shown but not counted", () => {
    const fees = new Set(gatewayFiles().flatMap(({ data }) => PER_SALE.map((name) => data.fees[name] ?? "—")));
    const silent = [...fees].map((fee) => [fee, figuresThatChangeNothing(fee)] as const).filter(([, figures]) => figures.length);
    expect(Object.fromEntries(silent)).toEqual(SHOWN_BUT_NOT_COUNTED);
  });
});
