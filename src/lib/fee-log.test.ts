import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { splitFrontmatter } from "./content-files";
import { addedEntries, entriesIn, unloggedChanges } from "./fee-log";

const card = (checked: string, rates: Record<string, string>) => ({ source: "https://contoh.example", checked, ...rates });

describe("unloggedChanges", () => {
  const before = [card("2026-07-02", { fpx: "RM1.00", ewallet: "1.5%", setup: "Contact sales" })];
  const after = [card("2026-07-17", { fpx: "RM1.00", ewallet: "1.2% - 1.3%", setup: "Contact sales" })];

  it("names a fee that changed without an entry for the day it was checked", () => {
    expect(unloggedChanges("boost", before, after, ["boost 2026-07-02", "billplz 2026-07-17"])).toEqual([
      'boost ewallet: 1.5% became 1.2% - 1.3%, with no new FEE_CHANGES entry for "boost" observed on 2026-07-17',
    ]);
    expect(unloggedChanges("boost", before, after, ["boost 2026-07-17"])).toEqual([]);
  });

  it("notices a fee that is no longer published, and ignores a change of wording", () => {
    expect(unloggedChanges("boost", before, [card("2026-07-17", { fpx: "RM 1", ewallet: "Contact sales", setup: "—" })], [])).toHaveLength(1);
  });

  it("counts only entries added since, so an old entry for the same day is not enough", () => {
    expect(addedEntries(["boost 2026-07-17"], ["boost 2026-07-17", "boost 2026-07-17"])).toEqual(["boost 2026-07-17"]);
    expect(addedEntries(["boost 2026-07-17"], ["boost 2026-07-17"])).toEqual([]);
  });
});

describe("this branch", () => {
  const git = (...args: string[]) => execFileSync("git", args, { encoding: "utf8" });
  const gateways = "src/content/gateways";
  const log = "src/lib/fee-changes.ts";
  const cards = (file: string) => [(splitFrontmatter(readFileSync(file, "utf8")).frontmatter as { fees: Record<string, string> }).fees].flat();

  it("logs every fee it changes", () => {
    const base = process.env.MPG_BASE ?? git("merge-base", "origin/master", "HEAD").trim();
    const old = mkdtempSync(join(tmpdir(), "mpg-base-"));
    try {
      git("archive", "--output", join(old, "base.tar"), base, gateways, log);
      execFileSync("tar", ["-xf", join(old, "base.tar"), "-C", old]);
      const added = addedEntries(entriesIn(readFileSync(join(old, log), "utf8")), entriesIn(readFileSync(log, "utf8")));
      const kept = readdirSync(join(old, gateways)).filter((file) => existsSync(join(gateways, file)));
      const missing = kept.flatMap((file) =>
        unloggedChanges(file.replace(/\.md$/, ""), cards(join(old, gateways, file)), cards(join(gateways, file)), added),
      );
      expect(missing).toEqual([]);
    } finally {
      rmSync(old, { recursive: true });
    }
  });
});
