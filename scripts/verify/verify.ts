#!/usr/bin/env node
import { existsSync } from "node:fs";
import { chromium } from "playwright-core";
import { buildIsCurrent, buildUnlessCurrent, revision, serveLikeCloudflarePages } from "./app.ts";
import { DESKTOP, PHONE, launchCutOffFromInternet, withDrive, type Drive, type Journey } from "./drive.ts";
import { features, mappedScreens } from "./screens.ts";

const USAGE = `verify.ts <command>
  doctor                      is this checkout worth driving?
  run <feature>|screens|all   run mapped journeys, save evidence
  drive <address> [--phone] [step...]
      steps, in order: "click <name>"  "fill <label> = <text>"  "press <key>"  "read"  "shot <name>"
features: ${features().join(", ")}`;

const stamp = () => new Date().toISOString().slice(0, 19).replaceAll(":", "-");

async function doctor() {
  const checks: [string, boolean][] = [];
  checks.push([`browser installed at ${chromium.executablePath()}`, existsSync(chromium.executablePath())]);
  const fresh = buildIsCurrent();
  const built = buildUnlessCurrent();
  checks.push([`build matches the source at ${revision()} (${fresh ? "reused" : "rebuilt"})`, buildIsCurrent()]);
  const site = await serveLikeCloudflarePages(built);
  const browser = await launchCutOffFromInternet();
  try {
    const page = await browser.newPage();
    const home = await page.goto(site.url);
    checks.push(["home page answers with the live security policy", home?.status() === 200 && Boolean(home.headers()["content-security-policy"])]);
    checks.push(["outside hosts are unreachable", await page.goto("https://malaysiapg.com.my/").then(() => false, () => true)]);
  } finally {
    await browser.close();
    await site.close();
  }
  for (const [what, ok] of checks) console.log(`${ok ? "ok  " : "FAIL"} ${what}`);
  if (checks.some(([, ok]) => !ok)) process.exitCode = 1;
}

const everyScreen = (locale: "" | "/ms"): Journey => async (d) => {
  const wide = d.page.viewportSize()!.width;
  const withOwnAddress = mappedScreens().filter((s) => s.file !== "404.astro");
  for (const s of withOwnAddress) {
    if (!s.file.endsWith(".astro")) {
      const res = await d.page.request.get(d.url + s.address);
      d.check(res.ok() && (await res.text()).length > 100, `${s.address} answers`);
      continue;
    }
    const address = locale + s.address;
    await d.go(address);
    const width = await d.page.evaluate(() => document.documentElement.scrollWidth);
    if (width > wide) d.problem(`${address} is ${width}px wide on a ${wide}px screen`);
    if ((await d.page.locator("h1").count()) !== 1) d.problem(`${address} does not have one main heading`);
    await d.shot(address.replace(/\?.*/, "").split("/").filter(Boolean).join("-") || "home");
  }
};

async function run(what: string) {
  const names = what === "all" ? [...features(), "screens"] : [what];
  const at = stamp();
  let failed = 0;
  for (const name of names) {
    if (name !== "screens" && !features().includes(name)) throw new Error(`no feature "${name}"\n${USAGE}`);
    const runs: [string, typeof DESKTOP, Journey][] =
      name === "screens"
        ? [["screens", DESKTOP, everyScreen("")], ["screens-phone", PHONE, everyScreen("")], ["screens-ms-phone", PHONE, everyScreen("/ms")]]
        : [[name, DESKTOP, ((await import(`./journeys/${name}.ts`)) as { default: Journey }).default]];
    for (const [label, viewport, journey] of runs) {
      console.log(label);
      try {
        console.log(`  PASS, evidence in ${await withDrive(label, at, viewport, journey)}`);
      } catch (e) {
        failed++;
        console.log(`  FAILED ${label}: ${(e as Error).message}`);
      }
    }
  }
  if (failed) process.exitCode = 1;
}

async function step(d: Drive, text: string) {
  const [verb, ...rest] = text.split(" ");
  const arg = rest.join(" ");
  const { page } = d;
  if (verb === "click") {
    const hit = page.getByRole("button", { name: arg }).or(page.getByRole("link", { name: arg })).or(page.getByLabel(arg)).or(page.getByText(arg, { exact: true }));
    await hit.filter({ visible: true }).first().click();
  } else if (verb === "fill") {
    const [label, value] = arg.split(" = ");
    await page.getByLabel(label).or(page.getByPlaceholder(label)).first().fill(value);
  } else if (verb === "press") await page.keyboard.press(arg);
  else if (verb === "read") return d.log((await page.locator("main").innerText()).slice(0, 6000));
  else if (verb === "shot") return d.shot(arg);
  else throw new Error(`unknown step "${text}"\n${USAGE}`);
  d.log(`${text}, now at ${d.address}`);
}

const [command, ...args] = process.argv.slice(2);
if (command === "doctor") await doctor();
else if (command === "run" && args[0]) await run(args[0]);
else if (command === "drive" && args[0]?.startsWith("/")) {
  const steps = args.slice(1).filter((a) => a !== "--phone");
  const dir = await withDrive("drive", stamp(), args.includes("--phone") ? PHONE : DESKTOP, async (d) => {
    await d.go(args[0]);
    for (const s of steps) await step(d, s);
  });
  console.log(`evidence in ${dir}`);
} else {
  console.log(USAGE);
  process.exitCode = 2;
}
