declare global {
  interface Window {
    ym: (...args: unknown[]) => void;
  }
}

function loadScript(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.append(script);
}

function startAnalytics(counter: number, measurement: string) {
  const queue: IArguments[] = [];
  function gtag(..._args: unknown[]) {
    // eslint-disable-next-line prefer-rest-params -- gtag expects an Arguments object.
    queue.push(arguments);
  }
  function ym(..._args: unknown[]) {
    ym.a.push(_args);
  }
  ym.a = [] as unknown[][];
  ym.l = Date.now();
  Object.assign(window, { dataLayer: queue, gtag, ym });
  gtag("js", new Date());
  gtag("config", measurement, { cookie_path: import.meta.env.BASE_URL });
  ym(counter, "init", {
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    webvisor: true,
  });
  loadScript("https://www.googletagmanager.com/gtag/js?id=" + measurement);
  loadScript("https://mc.yandex.ru/metrika/tag.js?id=" + counter);

  const channels = new Map([
    ["t.me", "telegram"],
    ["wa.me", "whatsapp"],
    ["max.ru", "max"],
    ["vk.ru", "vk"],
  ]);
  document.addEventListener("click", (event) => {
    const link = event.target instanceof Element && event.target.closest("a");
    if (!link) return;
    const channel =
      link.protocol === "tel:" ? "phone" : channels.get(link.hostname);
    if (!channel) return;
    const name = "contact_" + channel;
    gtag("event", name);
    window.ym(counter, "reachGoal", name);
  });
}

export function setupAnalytics() {
  const counter = Number(import.meta.env.VITE_METRIKA_ID);
  const measurement = import.meta.env.VITE_GA4_ID;
  if (!counter || !measurement) return;

  const key = `elena-realtor21:analytics:${counter}:${measurement}`;
  const notice = document.querySelector<HTMLElement>("#analytics-notice")!;
  const settings = document.querySelector<HTMLButtonElement>(
    "#analytics-settings",
  )!;
  settings.hidden = false;
  let active = false;
  function enable() {
    if (active) return;
    active = true;
    startAnalytics(counter, measurement);
  }
  settings.onclick = () => {
    notice.hidden = false;
  };
  notice.onclick = (event) => {
    if (!(event.target instanceof HTMLButtonElement)) return;
    const choice = event.target.value;
    notice.hidden = true;
    try {
      localStorage.setItem(key, choice);
    } catch {
      // Storage may be unavailable in private browsing.
    }
    if (choice === "yes") enable();
    else if (active) location.reload();
  };
  let saved;
  try {
    saved = localStorage.getItem(key);
  } catch {
    saved = null;
  }
  if (saved === "yes") enable();
  else if (saved !== "no") notice.hidden = false;
}
