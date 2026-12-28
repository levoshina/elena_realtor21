import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { getSiteUrl, getStructuredData } from "./src/data/metadata.ts";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { site } from "./src/data/site.ts";

const escape = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

export default defineConfig(({ command, isSsrBuild }) => {
  const basePath = (process.env.PAGES_BASE_PATH || "").replace(
    /^\/+|\/+$/g,
    "",
  );
  const base = basePath ? `/${basePath}/` : "/";
  const configuredUrl = process.env.PAGES_SITE_URL || site.origin;
  const url =
    process.env.PAGES_SITE_URL || site.approved
      ? getSiteUrl(configuredUrl)
      : undefined;
  if (
    command === "build" &&
    process.env.PAGES_SITE_URL &&
    url?.pathname !== base
  ) {
    throw new Error(
      "Путь публичного URL должен совпадать с базовым путём Vite",
    );
  }
  const analytics = readFileSync(
    new URL("./scripts/analytics.js", import.meta.url),
    "utf8",
  ).trim();
  const structuredData = getStructuredData(url);
  const imageUrl = url && new URL("og-image.jpg", url).href;

  return {
    base,
    build: { assetsInlineLimit: 0 },
    plugins: [
      react(),
      !isSsrBuild && {
        name: "site-metadata",
        transformIndexHtml(html) {
          const metadata = [
            `<script>${analytics}</script>`,
            `<title>${escape(site.title)}</title>`,
            `<meta name="description" content="${escape(site.description)}">`,
            `<meta name="robots" content="${site.approved ? "index, follow" : "noindex, nofollow"}">`,
            `<meta property="og:title" content="${escape(site.title)}">`,
            `<meta property="og:description" content="${escape(site.description)}">`,
            '<meta property="og:type" content="website">',
            '<meta property="og:locale" content="ru_RU">',
            `<script type="application/ld+json">${structuredData}</script>`,
          ];
          if (url && imageUrl) {
            metadata.push(
              `<link rel="canonical" href="${escape(url.href)}">`,
              `<meta property="og:url" content="${escape(url.href)}">`,
              `<meta property="og:image" content="${escape(imageUrl)}">`,
              '<meta property="og:image:width" content="1200">',
              '<meta property="og:image:height" content="630">',
              `<meta property="og:image:alt" content="${escape(site.name)} — частный риелтор">`,
            );
          }
          return html.replace("<!--META-->", () => metadata.join("\n    "));
        },
        generateBundle() {
          const analyticsHash = createHash("sha256")
            .update(analytics)
            .digest("base64");
          const hash = createHash("sha256")
            .update(structuredData)
            .digest("base64");
          this.emitFile({
            type: "asset",
            fileName: "security.caddy",
            source: `header Content-Security-Policy "default-src 'self'; script-src 'self' https://www.googletagmanager.com https://mc.yandex.ru 'sha256-${hash}' 'sha256-${analyticsHash}'; style-src 'self'; img-src 'self' https://*.google-analytics.com https://www.googletagmanager.com https://mc.yandex.ru https://mc.yandex.com; font-src 'self'; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://mc.yandex.ru https://mc.yandex.com https://*.webvisor.org; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"\n`,
          });
          const sitemapUrl =
            site.approved && url ? new URL("sitemap.xml", url) : undefined;
          this.emitFile({
            type: "asset",
            fileName: "robots.txt",
            source: `User-agent: *\nAllow: /\n${sitemapUrl ? `Sitemap: ${sitemapUrl.href}\n` : ""}`,
          });
          if (sitemapUrl && url) {
            this.emitFile({
              type: "asset",
              fileName: "sitemap.xml",
              source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${escape(url.href)}</loc></url></urlset>\n`,
            });
          }
        },
      },
    ],
  };
});
