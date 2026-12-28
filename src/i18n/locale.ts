export type Locale = "en" | "ms";

export function toLocale(v: string | undefined | null): Locale {
  return v === "ms" ? "ms" : "en";
}

export function getLocale(astro: { currentLocale?: string | undefined }): Locale {
  return toLocale(astro.currentLocale);
}

export function tr<T>(locale: Locale, dict: { en: T; ms: T }): T {
  return dict[locale];
}

const NOT_A_PAGE = /^\/(?:api|_astro|ms)(?:\/|$)|\.[a-z0-9]+(?:[?#]|$)/i;

export function localizePath(path: string, locale: Locale): string {
  if (locale === "en" || !path.startsWith("/") || path.startsWith("//")) return path;
  if (NOT_A_PAGE.test(path)) return path;
  return `/ms${path}`;
}

export function stripLocale(path: string): string {
  if (path === "/ms" || path === "/ms/") return "/";
  return path.startsWith("/ms/") ? path.slice(3) : path;
}

export function formatDate(iso: string, locale: Locale): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(locale === "ms" ? "ms-MY" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
