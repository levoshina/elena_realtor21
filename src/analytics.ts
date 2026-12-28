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

function startMetrika() {
  const queue: Ym = (...args) => (queue.a ??= []).push(args);
  queue.l = Date.now();
  window.ym ??= queue;
  window.ym(counter, "init", {
    ssr: true,
    webvisor: true,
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
  const banner = document.getElementById("analytics-choice");
  const settings = document.getElementById("cookie-settings");
  if (!banner || !settings) return;

  let choice: string | null = null;
  try {
    choice = localStorage.getItem(consentKey);
  } catch {
    // The browser may block storage. In that case consent lasts for this page only.
  }
  settings.hidden = false;
  banner.hidden = choice === "yes" || choice === "no";
  if (choice === "yes") startMetrika();

  settings.onclick = () => {
    banner.hidden = false;
    banner.querySelector("button")?.focus();
  };
  for (const button of banner.querySelectorAll<HTMLButtonElement>(
    "[data-consent]",
  )) {
    button.onclick = () => {
      const next = button.dataset.consent!;
      banner.hidden = true;
      try {
        localStorage.setItem(consentKey, next);
      } catch {
        // Keep the choice in memory.
      }
      if (choice === next) return;
      choice = next;
      if (next === "yes") startMetrika();
      else if (window.ym) location.reload();
    };
  }
  window.addEventListener("storage", (event) => {
    if (event.key === consentKey || event.key === null) location.reload();
  });
}
