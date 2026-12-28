import { site } from "./data/site";

const counter = 115962794;
const consentKey = "metrika-consent";
type Ym = ((id: number, method: string, value: string | object) => void) & {
  a?: unknown[][];
  l?: number;
};

declare global {
  interface Window {
    ym?: Ym;
  }
}

function startMetrika(webvisor: boolean) {
  const queue: Ym = (...args) => (queue.a ??= []).push(args);
  queue.l = Date.now();
  window.ym ??= queue;
  window.ym(counter, "init", {
    ssr: true,
    webvisor,
    clickmap: true,
    referrer: document.referrer,
    url: location.href,
    accurateTrackBounce: true,
    trackLinks: true,
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://mc.yandex.ru/metrika/tag.js?id=${counter}`;
  document.head.append(script);

  const goals = new Map([
    [`tel:${site.phone}`, "contact_phone"],
    [`mailto:${site.email}`, "contact_email"],
    ...site.messengers.map(
      ({ url, name }) => [url, "contact_" + name.toLowerCase()] as const,
    ),
  ]);
  document.addEventListener(
    "click",
    (event) => {
      if (!(event.target instanceof Element)) return;
      const href = event.target.closest("a")?.getAttribute("href");
      const goal = href && goals.get(href);
      if (goal) window.ym?.(counter, "reachGoal", goal);
    },
    true,
  );
}

export function setupAnalytics() {
  // Respect preferences saved before the settings panel was removed.
  let choice: string | null;
  try {
    choice = localStorage.getItem(consentKey);
  } catch {
    return;
  }
  if (choice !== "no") startMetrika(choice !== "basic");
}
