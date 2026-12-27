import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";

const SITE = "https://malaysiapg.com.my";
const LINK = new RegExp(`(?:(?:href|src)="|${SITE})(/(?!/)[^"'\`#?&\\s()<>\\\\]*)`, "g");

export function linkFaults(text: string, exists: (path: string) => boolean): string[] {
  const links = new Set([...text.matchAll(LINK)].map(([, path]) => path));
  return [...links].flatMap((path) => {
    const isFile = /\.[a-z0-9]+$/.test(path);
    if (!path.endsWith("/") && !isFile) return [`${path} needs a slash at the end`];
    return exists(path) ? [] : [`${path} is not a page or file of this site`];
  });
}

export function checkedLinks(): AstroIntegration {
  return {
    name: "checked-links",
    hooks: {
      "astro:build:done": ({ dir }) => {
        const dist = fileURLToPath(dir);
        const exists = (path: string) =>
          existsSync(join(dist, path, path.endsWith("/") ? "index.html" : "")) || existsSync(join(dist, `${path.slice(0, -1)}.html`));
        const faults = readdirSync(dist, { recursive: true, encoding: "utf8" })
          .filter((file) => /\.(html|txt|xml)$/.test(file))
          .flatMap((file) => linkFaults(readFileSync(join(dist, file), "utf8"), exists).map((fault) => `  ${file}: ${fault}`));
        if (faults.length) throw new Error(`Broken links: ${faults.length}\n${faults.slice(0, 40).join("\n")}`);
      },
    },
  };
}
