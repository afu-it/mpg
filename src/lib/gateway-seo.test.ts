import { describe, it, expect } from "vitest";
import { gatewayFiles, gatewayMsFiles } from "./content-files";
import { splitName } from "./name";
import {
  gatewaySeoTitle,
  gatewaySeoDescription,
  isPublished,
  TITLE_MIN,
  TITLE_MAX,
  DESC_MIN,
  DESC_MAX,
  type GatewaySeoInput,
} from "./gateway-seo";
import type { Locale } from "../i18n/locale";

const gateways = gatewayFiles();
const bySlug = new Map(gateways.map((g) => [g.id, g]));
const malay = new Map(gatewayMsFiles().map((g) => [g.id, g.data]));

function input({ id, data }: (typeof gateways)[number], locale: Locale): GatewaySeoInput {
  const ms = locale === "ms" ? malay.get(id) : undefined;
  return {
    brand: splitName(data.name).base,
    tagline: ms?.tagline ?? data.tagline,
    settlement: ms?.settlement ?? data.settlement,
    verified_date: data.verified_date,
    fees: data.fees,
    others: gateways.length - 1,
  };
}

describe("isPublished", () => {
  it("accepts real figures only", () => {
    expect(isPublished("RM1.00")).toBe(true);
    expect(isPublished("1.5%")).toBe(true);
    expect(isPublished("Contact sales")).toBe(false);
    expect(isPublished("—")).toBe(false);
    expect(isPublished("Interchange++")).toBe(false);
    expect(isPublished("1.6%–2.4% *")).toBe(false);
  });
});

describe.each(["en", "ms"] as const)("gateway detail SEO (%s)", (locale) => {
  const rows = gateways.map((gateway) => {
    const i = input(gateway, locale);
    return { file: gateway.id, i, title: gatewaySeoTitle(i, locale), desc: gatewaySeoDescription(i, locale) };
  });

  it("reads every gateway", () => {
    expect(rows.length).toBeGreaterThan(50);
  });

  it.each(rows)("$file title and description sit inside the SERP windows", ({ title, desc }) => {
    expect(title.length, title).toBeGreaterThanOrEqual(TITLE_MIN);
    expect(title.length, title).toBeLessThanOrEqual(TITLE_MAX);
    expect(desc.length, desc).toBeGreaterThanOrEqual(DESC_MIN);
    expect(desc.length, desc).toBeLessThanOrEqual(DESC_MAX);
  });

  it.each(rows)("$file never shows an unpublished fee or a dash", ({ i, title, desc }) => {
    for (const s of [title, desc]) expect(s).not.toMatch(/[–—*]/);
    expect(title).not.toMatch(/Interchange|Contact sales|Hubungi jualan/);
    expect(title).toContain(i.brand);
    expect(desc).toContain(String(i.others));
  });

  it("titles and descriptions are unique", () => {
    expect(new Set(rows.map((r) => r.title)).size).toBe(rows.length);
    expect(new Set(rows.map((r) => r.desc)).size).toBe(rows.length);
  });
});

describe("gateway detail SEO examples", () => {
  it("puts herepay's published fees in the title", () => {
    const i = input(bySlug.get("herepay")!, "en");
    expect(gatewaySeoTitle(i, "en")).toBe("Herepay fees 2026: FPX RM0.70, card RM0.70 + 1% | MPG");
    expect(gatewaySeoTitle(input(bySlug.get("herepay")!, "ms"), "ms")).toBe("Fee Herepay 2026: FPX RM0.70, kad RM0.70 + 1% | MPG");
  });

  it("falls back to a fee-free title when nothing is published", () => {
    expect(gatewaySeoTitle(input(bySlug.get("2c2p")!, "en"), "en")).toBe("2C2P Malaysia fees, features and setup | MPG");
  });
});
