// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { checkedLinks } from "./src/lib/links.ts";

export default defineConfig({
  site: "https://malaysiapg.com.my",
  i18n: {
    locales: ["en", "ms"],
    defaultLocale: "en",
    routing: { prefixDefaultLocale: false, fallbackType: "rewrite" },
    fallback: { ms: "en" },
  },
  integrations: [
    sitemap({ i18n: { defaultLocale: "en", locales: { en: "en-MY", ms: "ms-MY" } } }),
    checkedLinks(),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: { assetsInlineLimit: (file) => (file.endsWith(".woff2") ? false : undefined) },
  },
});
