# Compare gateways

`/compare/` puts up to seven gateways side by side. `/vs/`, `/alternatives/` and `/best/` are ready-made comparisons from the same data.

## Sub-features

- Add and remove gateways; the address keeps the choice, so it can be shared
- "Show differences only"
- Head-to-head pages, alternatives pages, and ranked lists by need

## How to get to it (user POV)

"Compare" in the top bar. "Comparisons" and "Best gateways" in the footer.

## Driving it with verify.ts

Preconditions: none.

```sh
node $v run compare
node $v drive "/compare/?ids=hitpay,billplz" "click Show differences only" "shot all-rows"
```

It works when the address lists the chosen gateways and each column shows that gateway's fees from the API.

## Gotchas

- "Show differences only" is on when the page opens, so equal rows are missing until you press it.
- After the seventh gateway the picker closes by itself.
