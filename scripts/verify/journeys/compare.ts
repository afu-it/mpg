import type { Journey } from "../drive.ts";

const journey: Journey = async (d) => {
  const { page } = d;
  const all = await d.publicApi();
  const fee = (slug: string, key: string) => all.find((g) => g.slug === slug)!.fees[key]!;
  const root = page.locator("#compare-root");

  await d.go("/compare/?ids=hitpay,billplz");
  d.check(await root.getByText(fee("billplz", "fpx"), { exact: false }).first().isVisible(), "Billplz column shows its FPX fee");
  await page.locator("#compare-add").click();
  await page.getByPlaceholder("Search…").fill("toyyib");
  await page.getByRole("button", { name: /toyyibPay/i }).last().click();
  await page.getByRole("button", { name: "Close" }).click();
  d.equal(new URL(page.url()).searchParams.get("ids"), "hitpay,billplz,toyyibpay", "adding a gateway puts it in the address");
  await d.shot("three-gateways");

  const rows = root.locator("tr");
  const different = await rows.count();
  await page.getByText("Show differences only").click();
  d.check((await rows.count()) > different, `turning off "differences only" goes from ${different} to ${await rows.count()} rows`);
  await page.getByRole("button", { name: /^Remove HitPay/ }).click();
  d.equal(new URL(page.url()).searchParams.get("ids"), "billplz,toyyibpay", "removing one updates the address");
  await d.shot("all-rows");

  await d.go("/compare/?ids=moby,boost");
  const perMonth = root.locator("tr", { hasText: "Monthly / annual" });
  d.equal(await perMonth.getByTitle("Lowest").allInnerTexts(), [fee("boost", "monthly")], `${fee("boost", "monthly")} is lower than ${fee("moby", "monthly")}`);
  await d.shot("yearly-and-monthly");

  await d.go("/vs/");
  await page.getByRole("link", { name: /Billplz vs HitPay/i }).first().click();
  d.equal(d.address, "/vs/billplz-vs-hitpay/", "a head-to-head opens from the list");
  const text = await page.locator("main").innerText();
  for (const slug of ["billplz", "hitpay"]) d.check(text.includes(fee(slug, "fpx")), `head-to-head shows ${slug}'s FPX fee`);
  await d.shot("head-to-head");

  await d.go("/best/payment-gateway-fpx/");
  await d.shot("best-for-fpx");
};

export default journey;
