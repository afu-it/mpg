import type { Journey } from "../drive.ts";

const journey: Journey = async (d) => {
  const { page } = d;
  const all = await d.publicApi();

  await d.go("/calculator/");
  await page.locator('label:has(input[name="calc-ch"][value="fpx"])').click();
  await page.locator("#calc-amount").fill("250");
  const rows = page.locator("#calc-rows tr");
  const list = (await rows.allInnerTexts()).map((t) => t.replace(/\s+/g, " "));
  const costs = list.map((t) => Number(/RM([\d,.]+) [\d.]+%/.exec(t)?.[1].replaceAll(",", "")));
  d.check(costs.length > 20 && costs.every((c, i) => c >= (costs[i - 1] ?? 0)), `${costs.length} gateways priced for a RM250 FPX sale, cheapest first`);
  const flat = all.find((g) => /^RM\d+\.\d\d$/.test(g.fees.fpx ?? "") && list.some((t) => t.includes(g.name)))!;
  const percent = ((Number(flat.fees.fpx!.slice(2)) / 250) * 100).toFixed(2);
  d.check(list.find((t) => t.includes(flat.name))!.includes(`${flat.fees.fpx} ${percent}%`), `${flat.name}'s flat ${flat.fees.fpx} is ${percent}% of RM250`);
  await d.shot("calculator");

  await page.locator("#calc-amount").fill("1000");
  const onRM1000 = (await rows.allInnerTexts()).map((t) => t.replace(/\s+/g, " "));
  const costOnRM1000 = (name: string) => Number(/RM([\d,.]+) [\d.]+%/.exec(onRM1000.find((t) => t.includes(name)) ?? "")?.[1]);
  for (const { name, fees } of all) {
    const [, fee, addOn] = /^RM([\d.]+) \+ RM([\d.]+)$/.exec(fees.fpx ?? "") ?? [];
    if (addOn) d.equal(costOnRM1000(name), Number((Number(fee) + Number(addOn)).toFixed(2)), `${name} counts both parts of ${fees.fpx}`);
    const [, most] = /% .*\(max RM([\d.]+)\)$/.exec(fees.fpx ?? "") ?? [];
    if (most) d.equal(costOnRM1000(name), Number(most), `${name} stops at its maximum on a RM1,000 sale: ${fees.fpx}`);
  }
  await d.shot("calculator-add-ons-and-maximum");

  await d.go("/choose/");
  const next = page.locator("#choose-next");
  await page.getByText("No-code (payment links)").click();
  await next.click();
  await page.getByText("FPX (online banking)").click();
  await page.getByText("DuitNow QR", { exact: true }).click();
  await d.shot("choose-channels");
  await next.click();
  await next.click();
  await next.click();
  const results = page.locator("#choose-results");
  const picks = await results.locator("a.font-medium").evaluateAll((links) => links.map((a) => a.getAttribute("href")!.split("/")[2]));
  const wrong = picks.filter((slug) => {
    const g = all.find((x) => x.slug === slug)!;
    return !g.features.no_code || !g.channels.includes("fpx") || !g.channels.includes("duitnowqr");
  });
  d.check(picks.length > 0, `the wizard suggests ${picks.join(", ")}`);
  d.equal(wrong, [], "every suggestion meets every answer");
  await d.shot("choose-results");
  await results.getByRole("link", { name: "Compare these →" }).click();
  d.equal(new URL(page.url()).searchParams.get("ids")?.split(","), picks, "the shortlist carries over to compare");
};

export default journey;
