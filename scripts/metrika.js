/* global window, document, localStorage, location, ym */
// Keep the counter visible in the initial HTML for Yandex Direct.
(function () {
  let choice;
  try {
    choice = localStorage.getItem("metrika-consent");
  } catch {
    return;
  }
  if (choice === "no") return;

  window.ym =
    window.ym ||
    function (...args) {
      (window.ym.a = window.ym.a || []).push(args);
    };
  window.ym.l = Date.now();
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://mc.yandex.ru/metrika/tag.js?id=115962794";
  document.head.append(script);
  ym(115962794, "init", {
    ssr: true,
    webvisor: choice !== "basic",
    clickmap: true,
    referrer: document.referrer,
    url: location.href,
    accurateTrackBounce: true,
    trackLinks: true,
  });
})();
