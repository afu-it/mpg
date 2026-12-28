import type { Journey } from "../drive.ts";

const CHANNELS = ["fpx", "card", "ewallet", "duitnowqr"] as const;

const journey: Journey = async (d) => {
  const { page } = d;
  const all = await d.publicApi();
  const hitpay = all.find((g) => g.slug === "hitpay")!;

  await d.go("/gateways/");
  await page.getByLabel("Search payment gateways by name").fill("hitpay");
  await page.locator("#gw-table").getByRole("link", { name: /HitPay/ }).click();
  d.equal(d.address, "/gateway/hitpay/", "a directory row opens the gateway");
  await d.shot("gateway");
  const source = page.getByRole("link", { name: "official source" }).last();
  await source.scrollIntoViewIfNeeded();
  await d.shot("source-and-date");

  const full = await (await page.request.get(`${d.url}/llms-full.txt`)).text();
  for (const g of all) {
    await page.goto(`${d.url}/gateway/${g.slug}/`);
    const text = (await page.locator("main").innerText()).replace(/\s+/g, " ");
    const missing = CHANNELS.map((c) => g.fees[c]!).filter((fee) => /\d/.test(fee) && !text.includes(fee));
    const problems = [
      ...missing.map((fee) => `fee "${fee}" is not on the page`),
      ...(text.includes(`Last verified ${g.verified_date}`) ? [] : ["no verified date"]),
      ...((await page.locator(`main a[href="${g.source}"]`).count()) > 0 ? [] : ["no link to its source"]),
      ...(full.includes(g.source) ? [] : ["llms-full.txt lacks its source"]),
    ];
    if (problems.length) d.check(false, `${g.slug}: ${problems.join(", ")}`);
    const own = (await (await page.request.get(`${d.url}/api/gateways/${g.slug}.json`)).json()) as { gateway?: unknown };
    if (JSON.stringify(own.gateway ?? own).includes(JSON.stringify(g.fees)) === false) d.check(false, `${g.slug}: its own JSON disagrees with the full list`);
  }
  d.log(`ok   all ${all.length} gateway pages show the API's fees, verified date and source link`);

  await d.go("/fee-changes/");
  const items = page.locator(".fc-item").filter({ visible: true });
  const total = await items.count();
  await page.locator('#fc-filter [data-kind="increase"]').click();
  const increases = await items.count();
  d.check(increases > 0 && increases < total, `the Increase filter leaves ${increases} of ${total} changes`);
  await d.shot("fee-changes");
  d.check(hitpay.source.startsWith("https://"), "HitPay's source is a web page");
};

export default journey;
