const FIGURE = /RM\s?(?<ringgit>\d[\d,]*(?:\.\d+)?)|(?<percent>\d+(?:\.\d+)?)\s?%|(?<day>T\+\d+)/g;

export function figures(text: string): string[] {
  return [...text.matchAll(FIGURE)].map(({ groups }) => {
    if (groups!.day) return groups!.day;
    if (groups!.percent) return `${Number(groups!.percent)}%`;
    return `RM${Number(groups!.ringgit.replaceAll(",", ""))}`;
  });
}
