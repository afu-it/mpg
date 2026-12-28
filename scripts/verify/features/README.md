# Feature map

What people do on malaysiapg.com.my, and the screens they do it on. Every page in `src/pages` has one row here; `map.test.ts` fails when one is missing.

| Feature | What a person gets done |
| --- | --- |
| [find-gateway](find-gateway.md) | Find gateways by name, payment method or type |
| [read-fees](read-fees.md) | Read one gateway's fees, and see where they came from and when |
| [compare](compare.md) | Put gateways side by side |
| [work-out-cost](work-out-cost.md) | Get the cost of a sale, or a shortlist |
| [guides](guides.md) | Read guides, follow old links, contact us |

## Screens

Each page also exists in BM under `/ms/`. The address is one real example.

| Page file | Address | Feature |
| --- | --- | --- |
| `index.astro` | `/` | [find-gateway](find-gateway.md) |
| `gateways.astro` | `/gateways/` | [find-gateway](find-gateway.md) |
| `gateway/[slug].astro` | `/gateway/hitpay/` | [read-fees](read-fees.md) |
| `fee-changes.astro` | `/fee-changes/` | [read-fees](read-fees.md) |
| `about.astro` | `/about/` | [read-fees](read-fees.md) |
| `api/gateways.json.ts` | `/api/gateways.json` | [read-fees](read-fees.md) |
| `api/gateways/[slug].json.ts` | `/api/gateways/hitpay.json` | [read-fees](read-fees.md) |
| `llms.txt.ts` | `/llms.txt` | [read-fees](read-fees.md) |
| `llms-full.txt.ts` | `/llms-full.txt` | [read-fees](read-fees.md) |
| `compare.astro` | `/compare/?ids=hitpay,billplz` | [compare](compare.md) |
| `vs/index.astro` | `/vs/` | [compare](compare.md) |
| `vs/[pair].astro` | `/vs/billplz-vs-hitpay/` | [compare](compare.md) |
| `alternatives/[slug].astro` | `/alternatives/hitpay/` | [compare](compare.md) |
| `best/[profile].astro` | `/best/payment-gateway-fpx/` | [compare](compare.md) |
| `best/fastest-settlement.astro` | `/best/fastest-settlement/` | [compare](compare.md) |
| `best/payment-gateway-without-ssm.astro` | `/best/payment-gateway-without-ssm/` | [compare](compare.md) |
| `calculator.astro` | `/calculator/` | [work-out-cost](work-out-cost.md) |
| `choose.astro` | `/choose/` | [work-out-cost](work-out-cost.md) |
| `blog/index.astro` | `/blog/` | [guides](guides.md) |
| `blog/[slug].astro` | `/blog/hitpay-fees-explained/` | [guides](guides.md) |
| `blog/fees-pricing.astro` | `/blog/fees-pricing/` | [guides](guides.md) |
| `blog/recurring-payments.astro` | `/blog/recurring-payments/` | [guides](guides.md) |
| `learn/index.astro` | `/learn/` | [guides](guides.md) |
| `learn/[platform].astro` | `/learn/woocommerce-payment-gateways/` | [guides](guides.md) |
| `learn/ai-agents.astro` | `/learn/ai-agents/` | [guides](guides.md) |
| `learn/api.astro` | `/learn/api/` | [guides](guides.md) |
| `learn/checklist.astro` | `/learn/checklist/` | [guides](guides.md) |
| `learn/how-to-accept-fpx.astro` | `/learn/how-to-accept-fpx/` | [guides](guides.md) |
| `learn/integration-flow.astro` | `/learn/integration-flow/` | [guides](guides.md) |
| `learn/glossary/index.astro` | `/learn/glossary/` | [guides](guides.md) |
| `learn/glossary/[term].astro` | `/learn/glossary/mdr/` | [guides](guides.md) |
| `privacy.astro` | `/privacy/` | [guides](guides.md) |
| `contact.astro` | `/contact/` | [guides](guides.md) |
| `contribute.astro` | `/contribute/` | [guides](guides.md) |
| `404.astro` | `/404/` | [guides](guides.md) |
