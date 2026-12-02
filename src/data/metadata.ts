import { site } from "./site.ts";

export function getSiteUrl(value: string) {
  const url = new URL(value);
  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    url.hostname.endsWith(".invalid")
  ) {
    throw new Error("Нужен публичный HTTPS-адрес сайта");
  }
  url.pathname = url.pathname.replace(/\/*$/, "/");
  return url;
}

export function getStructuredData(url: URL | undefined) {
  const personId = url ? `${url.href}#elena-levoshina` : undefined;
  const person = {
    "@type": "Person",
    "@id": personId,
    name: site.name,
    jobTitle: site.profession,
    description: site.description,
    url: url?.href,
    ...(site.approved ? { telephone: site.phone } : {}),
  };

  return JSON.stringify({
    "@context": "https://schema.org",
    ...(url
      ? {
          "@graph": [
            {
              "@type": "WebSite",
              "@id": `${url.href}#website`,
              name: site.title,
              url: url.href,
              inLanguage: "ru",
              publisher: { "@id": personId },
            },
            person,
            {
              "@type": "WebPage",
              "@id": url.href,
              url: url.href,
              name: site.title,
              description: site.description,
              inLanguage: "ru",
              isPartOf: { "@id": `${url.href}#website` },
              about: { "@id": personId },
            },
          ],
        }
      : person),
  }).replaceAll("<", "\\u003c");
}
