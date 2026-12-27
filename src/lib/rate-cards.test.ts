import { describe, expect, it } from "vitest";
import { collections } from "../content.config";
import { schemaOf } from "./content-files";

const gateway = {
  name: "Contoh Pay",
  website: "https://contoh.example",
  tagline: "Made up for this test",
  settlement: "T+1",
  min_txn: "—",
  channels: ["fpx"],
  features: { no_code: true, api: true, recurring: false },
};
const pricing = { source: "https://contoh.example/pricing", checked: "2026-11-22" };
const rates = { fpx: "RM1.00", card: "1.5%", ewallet: "1.5%", duitnowqr: "1%", setup: "RM0", monthly: "RM0" };
const read = (fees: unknown, more = {}) => schemaOf(collections.gateways).safeParse({ ...gateway, fees, ...more });
const faults = (fees: unknown, more = {}) => read(fees, more).error?.issues.map((i) => i.path.join("."));

describe("rate cards", () => {
  it("publish fees with the page they came from and the day it was checked", () => {
    expect(read([{ ...pricing, ...rates }]).data).toMatchObject({
      fees: rates,
      source: pricing.source,
      verified_date: "2026-11-22",
    });
  });

  it("refuse a fee with no source page", () => {
    expect(faults([{ checked: pricing.checked, ...rates }])).toEqual(["fees.0.source"]);
    expect(faults([{ ...pricing, source: "see their site", ...rates }])).toEqual(["fees.0.source"]);
  });

  it("refuse a fee with no real check date", () => {
    expect(faults([{ source: pricing.source, ...rates }])).toEqual(["fees.0.checked"]);
    expect(faults([{ ...pricing, checked: "2026-02-30", ...rates }])).toEqual(["fees.0.checked"]);
  });

  it("refuse a plan with no source page or date", () => {
    const plan = { name: "Pro", rows: [{ label: "FPX", value: "RM0.80" }] };
    expect(faults([{ ...pricing, ...rates }], { plans: [plan] })).toEqual(["plans.0.source", "plans.0.checked"]);
  });

  it("refuse the old gateway-wide date and source", () => {
    expect(read(rates, { verified_date: "2026-11-22", source: pricing.source }).success).toBe(false);
  });

  it("refuse a fee with a part that the cost would leave out", () => {
    expect(faults([{ ...pricing, ...rates, fpx: "RM1.20 + 90 sen", monthly: "RM50 per user" }])).toEqual(["fees.0.fpx", "fees.0.monthly"]);
  });

  it("refuse a missing fee, a misspelt one, and one given twice", () => {
    const { card, ...withoutCard } = rates;
    expect(faults([{ ...pricing, ...withoutCard }])).toEqual(["fees.card"]);
    expect(read([{ ...pricing, ...withoutCard, cards: card }]).success).toBe(false);
    expect(faults([{ ...pricing, ...rates }, { ...pricing, card: "2%" }])).toEqual(["fees.1.card"]);
  });

  it("claim only the oldest date when fees come from pages checked on different days", () => {
    const { ewallet, ...rest } = rates;
    const wallet = { source: "https://contoh.example/wallet", checked: "2026-07-17" };
    expect(read([{ ...pricing, ...rest }, { ...wallet, ewallet }]).data).toMatchObject({
      fees: rates,
      sources: [pricing, wallet],
      verified_date: "2026-07-17",
    });
  });
});
