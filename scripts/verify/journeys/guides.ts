import type { Journey } from "../drive.ts";

const OLD_ADDRESSES = {
  "/gateway/bizappay/": "/gateways/",
  "/ms/cara-pilih-payment-gateway/": "/ms/choose/",
};

const journey: Journey = async (d) => {
  const { page } = d;
  const all = await d.publicApi();

  await d.go("/blog/");
  await page.locator('main a[href="/blog/hitpay-fees-explained/"]').first().click();
  d.equal(d.address, "/blog/hitpay-fees-explained/", "a guide opens from the list");
  const box = page.locator("figure table");
  await box.scrollIntoViewIfNeeded();
  const hitpay = all.find((g) => g.slug === "hitpay")!;
  d.check((await box.innerText()).includes(hitpay.fees.fpx!), "the guide's fee table shows today's FPX fee");
  await d.shot("guide-fee-table");

  await d.go("/learn/");
  await page.locator('main a[href="/learn/glossary/"]').first().click();
  await page.locator('main a[href="/learn/glossary/mdr/"]').first().click();
  d.equal(d.address, "/learn/glossary/mdr/", "the glossary leads to a term");
  await d.shot("glossary-term");

  for (const [from, to] of Object.entries(OLD_ADDRESSES)) {
    await d.go(from);
    d.equal(d.address, to, `${from} still lands somewhere useful`);
  }
  await d.go("/gateway/no-such-gateway/", 404);
  d.check(await page.getByRole("heading", { name: "Page not found" }).isVisible(), "a wrong address says so");
  await d.shot("not-found");

  await d.go("/contribute/");
  d.check(await page.getByText("Sign up free first, then the form opens.").isVisible(), "the apply form asks a visitor to sign up first");
  await d.shot("contribute");
};

export default journey;
