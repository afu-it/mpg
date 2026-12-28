# Contributing to MPG

Thanks for helping keep Malaysia's payment gateway directory accurate. The
whole value of this site is **trustworthy, sourced data** — so the rules below
are strict about sources and relaxed about everything else.

## The hard rule (read this first)

**Every fee must come from an official source.**

- Fees sit on a rate card: `source:` (the provider's official pricing page),
  `checked:` (the day you opened it), then the fees that page shows. A file with
  a fee that has no page or date does not build.
- If a provider does not publish a rate: use `"Contact sales"` (negotiated /
  unpublished) or `"—"` (channel not offered). **Never guess or fabricate.**
- A figure that only exists on a third-party site gets a trailing `*` and is
  excluded from rankings.
- No `Offer`/`Rating` schema on fees, ever (spam-risk; recorded project rule).

PRs that add unsourced numbers will not be merged, no matter how plausible.

## How to contribute

1. **Fork** this repo and create a branch.
2. Make your change (see recipes below).
3. Run `npm run check` (lint, tests, types). It must pass.
4. Open a **pull request** describing what changed and linking the official
   source for any data change.

### Fix a wrong or outdated fee

Edit the gateway's file in `src/content/gateways/<slug>.md`: update the fee and
set `checked` on its rate card to today. If you checked only some of the fees, or
the new one is on another page, give those fees a rate card of their own:

```yaml
fees:
  - source: "https://example.com/pricing"
    checked: "2026-10-20"
    fpx: "RM1.00"
    # ...the other fees
  - source: "https://example.com/wallets"
    checked: "2026-12-28"
    ewallet: "1.5%"
```

If the check says it "cannot work out a cost from all of" a fee, do not shorten the
fee. Teach `src/lib/fees.ts` the new part, with a test.

Add the change to `FEE_CHANGES` in `src/lib/fee-changes.ts`, dated like `checked`.
Always add a new entry; never edit an old one.
Then run `npm run check`. It fails on a change you did not log, and on every
sentence, English or Malay, that still has the old number. Mention the change in your PR description.

### Add a missing Malaysian gateway

One new file in `src/content/gateways/` — no code needed. Copy an existing
entry as a template. Requirements:

- Operates in Malaysia (BNM-regulated or a licensed provider's product)
- `source` + `checked` on day one; unpublished fees stay `"Contact sales"`
- A real logo in `src/assets/logos/` if you can find an official mark
  (square symbol-marks preferred; `logo_round: true` for circular marks)

### Everything else

Supported banks/methods backfills, `dev_docs` links, MCP server sightings
(`mcp: official|community` — evidence required), Learn/blog copy fixes, and
code improvements are all welcome. For big changes, open an issue first.

## Style notes

- No em-dashes in prose (house style); the standalone `—` fee placeholder stays.
- Tests enforce SERP title/description windows and content rules — if
  `npm test` fails, read the assertion message; it usually tells you exactly
  what to fix.

## Licensing of contributions

Code contributions are accepted under MIT; data contributions under CC BY 4.0
(see LICENSE and LICENSE-DATA). By opening a PR you agree to license your
contribution under those terms.
