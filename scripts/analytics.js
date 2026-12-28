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

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", "G-HD8HVNEZ4B", {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const googleTag = document.createElement("script");
  googleTag.async = true;
  googleTag.src = "https://www.googletagmanager.com/gtag/js?id=G-HD8HVNEZ4B";
  document.head.append(googleTag);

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
