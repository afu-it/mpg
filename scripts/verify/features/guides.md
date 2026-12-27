# Guides and the rest

Articles, integration lessons, a glossary, and the about, contact and privacy pages.

## Sub-features

- `/blog/`: guides whose fee tables are filled from the gateway data
- `/learn/`: how to accept FPX, API and AI agent lessons, glossary
- Old addresses that redirect, and the "Page not found" page
- `/contribute/`: how to report a fee change

## How to get to it (user POV)

"Guides" and "Learn" in the top bar. The rest is in the footer.

## Driving it with verify.ts

Preconditions: none.

```sh
node $v run guides
node $v drive /blog/ "click Billplz pricing" "shot guide"
```

It works when a guide's fee table matches the API, old addresses land on a live page, and a wrong address gives a 404 with a way back.

## Gotchas

- Not covered: signing in, and the apply form on `/contribute/` that only signed-in people see. Both need the live Clerk key, and this build has none on purpose.
- The numbers written in a guide's sentences are typed by hand. A test checks them against the gateway data, not this journey.
