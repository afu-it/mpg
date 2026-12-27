import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

const COUNT = /\b[2-9]\d\b(?: [A-Za-z]+){0,2} gateways\b|gateways-\d+/g;

it("no page or document types the number of gateways by hand (fix: count the collection)", () => {
  const files = execFileSync("git", ["ls-files", "README.md", "CONTRIBUTING.md", "mcp/README.md", "public/*.txt", "src/pages", "src/lib", "src/i18n", "src/components", "src/content/posts", "src/content/posts-ms"], { encoding: "utf8" });
  const typed = files.trim().split("\n").filter((file) => !file.endsWith(".test.ts"))
    .flatMap((file) => [...readFileSync(file, "utf8").matchAll(COUNT)].map(([count]) => `${file}: ${count}`));
  expect(typed).toEqual([]);
});
