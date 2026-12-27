import { figures } from "./figures";

type RateCard = Record<string, string>;

const sameFigures = (a = "", b = "") => figures(a).join() === figures(b).join();

export function unloggedChanges(slug: string, before: RateCard[], after: RateCard[], newEntries: string[]): string[] {
  const was: RateCard = Object.assign({}, ...before);
  const is: RateCard = Object.assign({}, ...after);
  return Object.keys({ ...was, ...is })
    .filter((name) => name !== "source" && name !== "checked" && !sameFigures(was[name], is[name]))
    .map((name) => ({ name, checked: (after.find((card) => name in card) ?? after[0]).checked }))
    .filter(({ checked }) => !newEntries.includes(`${slug} ${checked}`))
    .map(({ name, checked }) => `${slug} ${name}: ${was[name]} became ${is[name]}, with no new FEE_CHANGES entry for "${slug}" observed on ${checked}`);
}

export const entriesIn = (feeChangesSource: string): string[] =>
  [...feeChangesSource.matchAll(/observed: "([^"]+)",\s*slug: "([^"]+)"/g)].map(([, observed, slug]) => `${slug} ${observed}`);

export function addedEntries(before: string[], after: string[]): string[] {
  const left = [...before];
  return after.filter((entry) => {
    const seen = left.indexOf(entry);
    if (seen >= 0) left.splice(seen, 1);
    return seen < 0;
  });
}
