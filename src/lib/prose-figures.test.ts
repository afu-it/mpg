import { describe, expect, it } from "vitest";
import { gatewayFiles, gatewayMsFiles, postFiles, postMsFiles } from "./content-files";
import { figures } from "./figures";

type Gateway = ReturnType<typeof gatewayFiles>[number]["data"];

const inData = ({ fees, plans, notes, settlement, min_txn, no_ssm, instant_settlement }: Gateway) =>
  figures(JSON.stringify([fees, plans, notes, settlement, min_txn, no_ssm, instant_settlement]));

const without = (list: string[], known: string[]) => [...new Set(list)].filter((f) => !known.includes(f));

describe("figures", () => {
  it("reads one amount the same way however it is typed", () => {
    expect(figures("RM1, RM 1.00 and **RM1,000.50**")).toEqual(["RM1", "RM1", "RM1000.5"]);
    expect(figures("1.20% + RM0.40, paid T+2")).toEqual(["1.2%", "RM0.4", "T+2"]);
  });
});

describe("a figure in a sentence that the gateway's data does not have (reread the sentence, or declare it under compared_with or not_fees)", () => {
  const gateways = gatewayFiles();
  const bySlug = new Map(gateways.map((g) => [g.id, g.data]));
  const malay = new Map(gatewayMsFiles().map((g) => [g.id, g]));
  const malayPosts = new Map(postMsFiles().map((p) => [p.id, p]));

  const check = (english: string, malayText: string, about: string[], notFees: string[]) => {
    const declared = figures(notFees.join());
    const known = [...about.flatMap((slug) => inData(bySlug.get(slug)!)), ...declared];
    expect.soft(without(figures(english), known), "in English").toEqual([]);
    expect.soft(without(figures(malayText), known), "in Malay").toEqual([]);
    expect.soft(without(declared, figures(english)), "declared under not_fees but no longer in the text").toEqual([]);
  };

  it.each(gateways.map((g) => [g.id, g] as const))("gateways/%s.md", (id, { data, body }) => {
    check(data.tagline + body, JSON.stringify(malay.get(id)), [id, ...data.compared_with], data.not_fees);
  });

  it.each(postFiles().map((p) => [p.id, p] as const))("posts/%s.md", (id, { data, body }) => {
    const english = JSON.stringify([data.title, data.description, data.faq, body]);
    check(english, JSON.stringify(malayPosts.get(id)), [...data.gateways, ...data.compared_with], data.not_fees);
  });
});
