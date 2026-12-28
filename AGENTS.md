# MPG

A static Astro site at malaysiapg.com.my that compares the fees of Malaysian payment gateways, in English and, under `/ms/`, in Malay. Each gateway is one Markdown file in `src/content/gateways/`. `mcp/` is a separate Cloudflare Worker with its own `package.json`.

## Work

- Run `npm run check` after each change (lint, tests, types). `npm run build` also checks every link.
- To see a change work, follow [scripts/verify](scripts/verify/README.md). It drives the real site in a browser of its own.
- To change a fee or add a gateway, follow [CONTRIBUTING.md](CONTRIBUTING.md).
- A push to `master` goes live. Cloudflare Pages builds and deploys it.
- `.safe-code/` holds the owner's notes, on the owner's machine only. When it is there, `ACTIVE.md` says where work stopped and `context/security.md` holds the security rules.

## Mistakes that a check now stops

| Mistake | What stops it |
| --- | --- |
| A fee without the page it came from and the day it was checked | The schema, `src/lib/rate-cards.ts` |
| A part of a fee, such as a second charge or a maximum, that the cost leaves out | `src/lib/fees.ts` refuses the fee, in the schema and so in the build, and `src/lib/fee-parts.test.ts` |
| An old fee left in a sentence, a guide or the Malay page | `src/lib/prose-figures.test.ts` |
| A changed fee that the change log does not mention | `src/lib/fee-log.test.ts` |
| The number of gateways typed by hand | `src/lib/typed-counts.test.ts` |
| A link without its last slash, or to a page that is gone | `src/lib/links.ts` in the build, and the type of `href()` in `src/i18n/client.ts` |
| A new page that nobody drives | `scripts/verify/map.test.ts` |

A mistake seen a second time gets a row here and a check that fails on it.

## Rules that no check can hold

- Never make up a fee. Open the provider's own page, then write the day you opened it in `checked`. A new date without opening the page passes every check and misleads readers.
- Write `"Contact sales"` when the provider does not publish a rate, and `"—"` when it does not offer the method.
- Never commit keys. `.env` stays out of git. The public Clerk key for the live site is a build variable in Cloudflare Pages, and no Clerk `sk_` key is used anywhere.
- Keep the site static. Sign-in runs in the browser (`src/scripts/auth.ts`), so it needs no server adapter and no `@clerk/astro`.
