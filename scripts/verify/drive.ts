import { appendFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { chromium, type Browser, type Page } from "playwright-core";
import type { ApiGateway } from "../../src/lib/api.ts";
import { OUT, buildUnlessCurrent, revision, serveLikeCloudflarePages } from "./app.ts";

export const DESKTOP = { width: 1440, height: 900 };
export const PHONE = { width: 390, height: 844 };

export class Drive {
  readonly page: Page;
  readonly url: string;
  readonly dir: string;
  readonly problems = new Set<string>();
  private shots = 0;

  constructor(page: Page, url: string, dir: string) {
    this.page = page;
    this.url = url;
    this.dir = dir;
    mkdirSync(dir, { recursive: true });
    page.setDefaultTimeout(10_000);
    const ours = (address: string) => address.startsWith(url);
    page.on("pageerror", (e) => this.problem(`script error: ${e.message}`));
    page.on("console", (m) => {
      const isFailedLoad = m.text().startsWith("Failed to load resource");
      if (m.type() === "error" && !isFailedLoad) this.problem(`console error: ${m.text()}`);
    });
    page.on("response", (r) => {
      const statusCheckedByGo = r.request().isNavigationRequest();
      if (!statusCheckedByGo && ours(r.url()) && r.status() >= 400) this.problem(`${r.status()} for ${r.url()}`);
    });
  }

  problem(text: string) {
    this.problems.add(text.replace(/base64,[\w+/=.]+/g, "base64,").slice(0, 300));
  }

  log(line: string) {
    console.log(`  ${line}`);
    appendFileSync(join(this.dir, "steps.txt"), `${line}\n`);
  }

  async go(path: string, status = 200) {
    const res = await this.page.goto(this.url + path, { waitUntil: "load" });
    this.equal(res?.status(), status, `${path} answers ${status}`);
  }

  get address() {
    return this.page.url().replace(this.url, "");
  }

  check(ok: boolean, what: string) {
    this.log(`${ok ? "ok  " : "FAIL"} ${what}`);
    if (!ok) throw new Error(what);
  }

  equal(actual: unknown, expected: unknown, what: string) {
    const same = JSON.stringify(actual) === JSON.stringify(expected);
    this.check(same, same ? what : `${what}: got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
  }

  async shot(name: string) {
    const file = `${String(++this.shots).padStart(2, "0")}-${name}.png`;
    await this.page.screenshot({ path: join(this.dir, file) });
    this.log(`shot ${file}`);
  }

  async publicApi(): Promise<ApiGateway[]> {
    const res = await this.page.request.get(`${this.url}/api/gateways.json`);
    return ((await res.json()) as { gateways: ApiGateway[] }).gateways;
  }
}

export const launchCutOffFromInternet = (): Promise<Browser> =>
  chromium.launch({ args: ["--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1"] });

export type Journey = (d: Drive) => Promise<void>;

export async function withDrive(name: string, stamp: string, viewport: typeof DESKTOP, steps: Journey) {
  const site = await serveLikeCloudflarePages(buildUnlessCurrent());
  const browser = await launchCutOffFromInternet();
  const dir = join(OUT, "evidence", stamp, name);
  try {
    const page = await browser.newPage({ viewport, reducedMotion: "reduce" });
    const d = new Drive(page, site.url, dir);
    d.log(`${name} at ${revision()}`);
    await steps(d);
    d.equal([...d.problems], [], "no faults seen on the way");
  } finally {
    await browser.close();
    await site.close();
  }
  return dir;
}
