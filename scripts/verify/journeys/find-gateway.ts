import { PHONE, type Journey } from "../drive.ts";

const journey: Journey = async (d) => {
  const { page } = d;
  const rows = page.locator("#gw-table tbody tr:not([data-divider])").filter({ visible: true });
  const slugs = () =>
    rows.evaluateAll((list) => list.map((r) => (r as HTMLElement).dataset.href!.split("/").at(-2)!));
  const all = await d.publicApi();

  await d.go("/");
  d.check(await page.getByText(`Fees for ${all.length} providers`).isVisible(), `home counts all ${all.length} gateways in the API`);
  await d.shot("home");
  await page.getByRole("link", { name: "Browse gateways" }).click();
  d.equal(d.address, "/gateways/", "home leads to the directory");

  const listed = all.filter((g) => g.category === "gateway").map((g) => g.slug);
  d.equal((await slugs()).sort(), listed.sort(), "directory opens on the same gateways as the API");
  const costs = all.filter((g) => g.category === "gateway" && g.rankable).map((g) => g.est_fee_rm100);
  const shown = await rows.evaluateAll((list) => list.filter((r) => r.dataset.rankable === "true").map((r) => Number(Number(r.dataset.value).toFixed(2))));
  d.equal(shown, costs, "cheapest first, in the API's order");
  await d.shot("directory");

  await page.getByLabel("Search payment gateways by name").fill("hitpay");
  d.equal(await slugs(), ["hitpay"], "search leaves only HitPay");
  await d.shot("search");
  await page.getByLabel("Search payment gateways by name").fill("no such gateway");
  d.check(await page.locator("#gw-empty").isVisible(), "a search with no match says so");
  await page.getByLabel("Search payment gateways by name").fill("");

  await page.setViewportSize(PHONE);
  await d.go("/gateways/");
  await page.locator("#gw-filters-open").click();
  await page.locator("#gw-filters").getByText("Channels").click();
  await page.locator('label:has([data-filter-channel="duitnowqr"])').click();
  await d.shot("phone-filters");
  await page.locator("#gw-filters-close").click();
  const withQr = all.filter((g) => g.category === "gateway" && g.channels.includes("duitnowqr")).map((g) => g.slug);
  d.equal((await slugs()).sort(), withQr.sort(), "the DuitNow QR filter matches the API");
  await d.shot("phone-filtered");

  await page.getByRole("link", { name: "BM", exact: true }).click();
  d.equal(d.address, "/ms/gateways/", "BM switch keeps the page");
  await rows.first().locator("a").first().click();
  d.check(d.address.startsWith("/ms/gateway/"), "a reader in BM stays in BM");
  await d.shot("phone-bm-gateway");
};

export default journey;
