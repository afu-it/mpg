import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "zod";
import { BNM_ROLES } from "./lib/bnm";
import { mergeRateCards, rateCards, seenOn } from "./lib/rate-cards";

const figuresInText = {
  compared_with: z.array(z.string()).default([]),
  not_fees: z.array(z.string()).default([]),
};

const gateways = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/gateways" }),
  schema: z.object({
    name: z.string(),
    slug: z.string().optional(),
    logo: z.string().optional(),
    logo_round: z.boolean().optional(),
    website: z.string().url(),
    tagline: z.string(),
    fees: rateCards,
    settlement: z.string(),
    min_txn: z.string(),
    // "gateway" (default), "bank" (bank-run gateway), "ewallet" (e-wallet merchant
    // acceptance), "bnpl", "infrastructure" (national rails operator, not a merchant gateway), or
    // "platform" (no-code selling platform / commerce layer; another gateway collects and settles the money)
    category: z.enum(["gateway", "bank", "ewallet", "bnpl", "infrastructure", "platform"]).default("gateway"),
    // platform only: slug of the gateway that actually processes the payments (e.g. "bayarcash")
    built_on: z.string().optional(),
    channels: z.array(z.enum(["fpx", "card", "ewallet", "duitnowqr", "bnpl"])),
    // online-banking banks supported beyond the standard FPX set (FPX banks come from src/lib/fpx-banks.ts)
    banks: z.array(z.string()).optional(),
    methods: z.array(z.string()).optional(),
    popularity: z.number().default(0),
    mcp: z.enum(["official", "community", "none"]).default("none"),
    webhooks: z.boolean().optional(),
    plugins: z.array(z.string()).optional(),
    dev_docs: z.string().url().optional(),
    features: z.object({
      no_code: z.boolean(),
      api: z.boolean(),
      recurring: z.boolean(),
    }),
    skill: z.string().optional(),
    plans: z
      .array(
        z.object({
          name: z.string(),
          eligibility: z.string().optional(),
          rows: z.array(z.object({ label: z.string(), value: z.string() })),
          settlement: z.string().optional(),
          ...seenOn,
        }),
      )
      .optional(),
    notes: z.string().optional(),
    ...figuresInText,
    // Bank Negara Malaysia regulatee lists (src/lib/bnm.ts). Set ONLY when an
    // official source ties this brand to the BNM-listed company (its own site,
    // terms or footer, or the BNM row naming the brand). Inferred links and
    // regulated partners do not count. Absent = not found under its own name.
    bnm: z
      .object({
        roles: z.array(z.enum(BNM_ROLES)).min(1),
        entity: z.string().min(1),
        checked: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
        evidence: z.string().url(),
      })
      .optional(),
    // Reader requests (2026-10-21). Set ONLY when the gateway's own page says so,
    // quoted verbatim; absent = not stated or not allowed (never inferred).
    // no_ssm: an individual can sign up without SSM business registration.
    no_ssm: z
      .object({
        detail: z.string().min(1),
        detail_ms: z.string().min(1),
        quote: z.string().min(1),
        source: z.string().url(),
        checked: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      })
      .optional(),
    // instant_settlement: real-time, instant or same-day payout to the merchant's
    // bank, even if only on a plan, add-on or for some methods (say which in detail)
    instant_settlement: z
      .object({
        detail: z.string().min(1),
        detail_ms: z.string().min(1),
        quote: z.string().min(1),
        source: z.string().url(),
        checked: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      })
      .optional(),
  }).transform(({ fees, ...gateway }, ctx) => ({ ...gateway, ...mergeRateCards(fees, ctx) })),
});

const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.string(),
    updatedDate: z.string().optional(),
    cluster: z.enum(["fees-pricing", "recurring-payments", "fpx-duitnow", "ewallet-bnpl"]),
    tags: z.array(z.string()).default([]),
    gateways: z.array(z.string()).default([]),
    sources: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    ...figuresInText,
    // hero/OG image (site-relative, e.g. /blog/billplz-fees-malaysia.webp),
    // 1200x630; screenshots of our own pages, so no licensing concerns
    image: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
});

const gatewaysMs = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/gateways-ms" }),
  schema: z.object({
    tagline: z.string(),
    settlement: z.string().optional(),
    min_txn: z.string().optional(),
    notes: z.string().optional(),
    // matched to the English plans by position: same count, same order
    plans: z
      .array(
        z.object({
          name: z.string().optional(),
          eligibility: z.string().optional(),
          // one label/value per English row, in order (omit value to keep the English figure)
          rows: z.array(z.object({ label: z.string(), value: z.string().optional() })).optional(),
          settlement: z.string().optional(),
        }),
      )
      .optional(),
  }),
});

const postsMs = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts-ms" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    imageAlt: z.string().optional(),
  }),
});

export const collections = { gateways, posts, gatewaysMs, postsMs };
