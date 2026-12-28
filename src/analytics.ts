import { site } from "./data/site";

const counter = 115962794;
type Ym = ((id: number, method: string, value: string | object) => void) & {
  a?: unknown[][];
  l?: number;
};

declare global {
  interface Window {
    ym?: Ym;
  }
}

export function setupAnalytics() {
  if (!window.ym) return;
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
