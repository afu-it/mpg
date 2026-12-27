import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { extname, join, resolve } from "node:path";

export const ROOT = resolve(import.meta.dirname, "../..");
export const OUT = join(ROOT, ".verify");
const SITE = join(OUT, "site");
const STAMP = join(OUT, "site.stamp");
const WITHOUT_SIGN_IN = { PUBLIC_CLERK_PUBLISHABLE_KEY: "" };

const git = (...args: string[]) => execFileSync("git", args, { cwd: ROOT, encoding: "utf8" });

function sourceHash(): string {
  const inputs = ["src", "public", "astro.config.mjs", "package-lock.json", "tsconfig.json"];
  const files = git("ls-files", "-coz", "--exclude-standard", "--", ...inputs).split("\0").filter(Boolean);
  const hash = createHash("sha256");
  for (const file of files) {
    const path = join(ROOT, file);
    if (existsSync(path)) hash.update(file).update(readFileSync(path));
  }
  return hash.digest("hex");
}

export const buildIsCurrent = () =>
  existsSync(SITE) && existsSync(STAMP) && readFileSync(STAMP, "utf8") === sourceHash();

export function buildUnlessCurrent(): string {
  if (buildIsCurrent()) return SITE;
  const stamp = sourceHash();
  const next = `${SITE}-${process.pid}`;
  const run = spawnSync(join(ROOT, "node_modules/.bin/astro"), ["build", "--outDir", next], {
    cwd: ROOT,
    encoding: "utf8",
    env: { ...process.env, ...WITHOUT_SIGN_IN },
  });
  if (run.status !== 0) {
    rmSync(next, { recursive: true, force: true });
    throw new Error(`astro build failed:\n${(run.stdout + run.stderr).slice(-3000)}`);
  }
  rmSync(SITE, { recursive: true, force: true });
  renameSync(next, SITE);
  mkdirSync(OUT, { recursive: true });
  writeFileSync(STAMP, stamp);
  return SITE;
}

export const revision = () =>
  `${git("rev-parse", "--short", "HEAD").trim()}${git("status", "--porcelain").trim() ? " with uncommitted changes" : ""}`;

interface HeaderRule {
  prefix: string;
  set: [name: string, value: string][];
  remove: string[];
}

function headerRules(site: string): HeaderRule[] {
  const rules: HeaderRule[] = [];
  for (const line of readFileSync(join(site, "_headers"), "utf8").split("\n")) {
    if (!line.trim() || line.startsWith("#")) continue;
    if (!/^\s/.test(line)) {
      rules.push({ prefix: line.trim().replace(/\*$/, ""), set: [], remove: [] });
      continue;
    }
    const rule = rules.at(-1)!;
    const text = line.trim();
    if (text.startsWith("! ")) rule.remove.push(text.slice(2));
    else rule.set.push([text.slice(0, text.indexOf(":")), text.slice(text.indexOf(":") + 1).trim()]);
  }
  return rules;
}

const TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".ico": "image/x-icon",
  ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml",
};

export async function serveLikeCloudflarePages(site: string) {
  const rules = headerRules(site);
  const redirects = new Map(
    readFileSync(join(site, "_redirects"), "utf8")
      .split("\n")
      .filter((l) => l.startsWith("/"))
      .map((l) => l.split(/\s+/))
      .map(([from, to, code]) => [from, { to, code: Number(code) }] as const),
  );
  const server = createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://localhost");
    const path = decodeURIComponent(url.pathname);
    res.setHeader("access-control-allow-origin", "*");
    for (const rule of rules.filter((r) => path.startsWith(r.prefix))) {
      for (const name of rule.remove) res.removeHeader(name);
      for (const [name, value] of rule.set) res.setHeader(name, value);
    }
    const redirect = redirects.get(path);
    if (redirect) return void res.writeHead(redirect.code, { location: redirect.to }).end();
    let file = join(site, path);
    if (!file.startsWith(site)) return void res.writeHead(400).end();
    if (existsSync(file) && statSync(file).isDirectory()) {
      if (!path.endsWith("/")) return void res.writeHead(308, { location: `${path}/${url.search}` }).end();
      file = join(file, "index.html");
    }
    const found = existsSync(file);
    const body = readFileSync(found ? file : join(site, "404.html"));
    res.writeHead(found ? 200 : 404, { "content-type": TYPES[found ? extname(file) : ".html"] ?? "application/octet-stream" });
    res.end(body);
  });
  await new Promise<void>((ready) => server.listen(0, "127.0.0.1", ready));
  return {
    url: `http://127.0.0.1:${(server.address() as AddressInfo).port}`,
    close: () => new Promise<void>((done) => { server.closeAllConnections(); server.close(() => done()); }),
  };
}
