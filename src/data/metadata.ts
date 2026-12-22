import { faq } from "./faq.ts";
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
              "@type": "RealEstateAgent",
              "@id": `${url.href}#agent`,
              name: `${site.profession} ${site.name}`,
              url: url.href,
              description: site.description,
              areaServed: { "@type": "Country", name: "Россия" },
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "Консультация",
                availableLanguage: "ru",
                ...(site.approved ? { telephone: site.phone } : {}),
              },
              ...(site.approved
                ? { telephone: site.phone, email: site.email }
                : {}),
            },
            {
              "@type": "WebPage",
              "@id": url.href,
              url: url.href,
              name: site.title,
              description: site.description,
              inLanguage: "ru",
              isPartOf: { "@id": `${url.href}#website` },
              about: { "@id": personId },
              mainEntity: { "@id": `${url.href}#agent` },
              hasPart: {
                "@type": "WebPageElement",
                "@id": `${url.href}#faq`,
                name: "Частые вопросы",
                mainEntity: faq.map(({ id, question, answer }) => ({
                  "@type": "Question",
                  "@id": `${url.href}#faq-${id}`,
                  name: question,
                  acceptedAnswer: { "@type": "Answer", text: answer },
                })),
              },
            },
          ],
        }
      : person),
  }).replaceAll("<", "\\u003c");
}
