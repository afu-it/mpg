# Read one gateway's fees

`/gateway/<slug>/` shows what one provider charges, the page the number came from, and when it was last checked. The JSON API, `llms-full.txt` and the change log publish the same data.

## Sub-features

- Fee rows, plans, settlement time and provenance notes
- "Last verified" date and "official source" link
- `/api/gateways.json` and `/api/gateways/<slug>.json`
- `/fee-changes/`: every change we logged, filtered by kind
- `/about/`: how the ranking works

## How to get to it (user POV)

Press a row in the directory. The change log is "Fee changes" in the footer.

## Driving it with verify.ts

Preconditions: none.

```sh
node $v run read-fees
node $v drive /gateway/billplz/ read "shot billplz"
```

It works when every gateway page shows each fee in the API, word for word, with its date and a link to its source.

## Gotchas

- This proves the pages agree with our data. It cannot prove the data agrees with the provider. Only opening the source page does that.
- A fee without a digit ("Contact sales", "—") may be worded differently on the page, so the journey compares only fees with a number.
