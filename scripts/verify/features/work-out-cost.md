# Work out the cost

`/calculator/` prices one sale at every gateway. `/choose/` asks four questions and gives a shortlist.

## Sub-features

- Any amount, by payment method or as a mix of FPX, card and e-wallet
- The three cheapest on top, then the full list
- Shortlist with reasons, which can be opened in the comparison

## How to get to it (user POV)

"Fee calculator" and "Help me choose" in the footer, or "Help me choose" on the home page.

## Driving it with verify.ts

Preconditions: none.

```sh
node $v run work-out-cost
node $v drive /calculator/ "fill Transaction amount (RM) = 250" "shot calculator"
```

It works when the list runs from cheapest to dearest, a flat fee costs the same at any amount, and every suggested gateway meets every answer.

## Gotchas

- Rates marked `*` (third-party) and "Contact sales" are left out of the calculator on purpose.
- When nothing fits, the shortlist relaxes an answer and says which one.
