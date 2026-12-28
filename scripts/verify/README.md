# Verify MPG

The real static build, served the way Cloudflare Pages serves it: the security policy in `public/_headers`, the redirects in `public/_redirects`, and the 404 page all apply. The browser is headless with a fresh profile, and it cannot reach any outside host. No `.env`, no secrets, no Clerk.

Run everything from the repo root.

```sh
v=scripts/verify/verify.ts
```

## Launch

There is nothing to start or stop. Each command builds the site if the source changed (about 15 seconds, otherwise nothing), serves it on a free port, does its work, and closes the server and the browser.

If the browser is missing: `npx playwright-core install chromium`.

Run one command at a time in a checkout, because they share the build. Two worktrees can run side by side.

## Doctor

```sh
node $v doctor
```

Run it first when anything looks off. It checks the browser, that the build matches the source (uncommitted changes included), that the live security policy is on, and that outside hosts are blocked.

## Drive

Whole journeys, from the [feature map](features/README.md):

```sh
node $v run find-gateway
node $v run screens      # every page: desktop, phone, and BM on a phone
node $v run all          # about 1 minute
```

By hand, on one page. Names are what a person reads on screen, and the steps run in order:

```sh
node $v drive /gateways/ "fill Search payment gateways by name = hitpay" "click HitPay" read "shot hitpay"
node $v drive /learn/api/ --phone "shot api"
```

A new page: add a row to the screens table in `features/README.md`. `npm run check` fails until you do. A new feature also needs a feature file and a journey.

## Evidence

Each run writes `.verify/evidence/<time>/<name>/`: numbered screenshots, and `steps.txt` with the commit. Git ignores it, and nothing deletes it.

A run fails on a script error, a file the security policy blocks, a missing file, a page wider than the screen, or a page without one main heading. Fees on screen are compared with `/api/gateways.json`, a second view of the same data.

Open the screenshots and look. A green run does not see an ugly page.

## Cleanup

Nothing stays running. Delete `.verify/` when you want the space back.

## Helpers

`verify.ts` is the only command. `app.ts` builds and serves, `drive.ts` holds what journeys share, `screens.ts` reads the map, and `map.test.ts` keeps the map complete.
