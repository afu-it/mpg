# Find a gateway

The home page and the directory at `/gateways/`: every provider in one table, cheapest first.

## Sub-features

- Home: how many gateways there are, and the five cheapest
- Directory: search by name, sort, filter by category, payment method and feature
- Phone: the filters sit in a drawer
- BM: the same pages under `/ms/`, and links there stay in BM

## How to get to it (user POV)

Open the site and press "Browse gateways", or "Gateways" in the top bar.

## Driving it with verify.ts

Preconditions: none.

```sh
node $v run find-gateway
node $v drive /gateways/ "fill Search payment gateways by name = hitpay" "shot search"
node $v drive /gateways/ --phone "click Filters" "click Channels" "shot drawer"
```

It works when the rows left on screen are the same gateways, in the same order, as `/api/gateways.json` gives for that filter.

## Gotchas

- The directory opens on category "Gateways", so it shows fewer rows than the total. Pick "All" to see banks, BNPL and e-wallets.
- Gateways with no published rate sit under a "Pricing on request" divider, and only while the sort is "Lowest fees".
- Channels and Features are folded in the filter list. Press the heading before a checkbox in it.
