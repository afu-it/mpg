import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { ROOT } from "./app.ts";

const HERE = import.meta.dirname;
const PAGES = join(ROOT, "src/pages");

export interface Screen {
  file: string;
  address: string;
  feature: string;
}

export const mappedScreens = (): Screen[] =>
  [...readFileSync(join(HERE, "features/README.md"), "utf8").matchAll(/^\| `([^`]+)` \| `([^`]+)` \| \[[^\]]+\]\(([\w-]+)\.md\) \|$/gm)]
    .map(([, file, address, feature]) => ({ file, address, feature }));

export const realScreens = (): string[] =>
  readdirSync(PAGES, { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile())
    .map((e) => relative(PAGES, join(e.parentPath, e.name)))
    .sort();

export const features = (): string[] =>
  readdirSync(join(HERE, "features")).filter((f) => f !== "README.md").map((f) => f.replace(/\.md$/, "")).sort();

export const hasJourney = (feature: string) => existsSync(join(HERE, "journeys", `${feature}.ts`));
export const featureText = (feature: string) => readFileSync(join(HERE, "features", `${feature}.md`), "utf8");
