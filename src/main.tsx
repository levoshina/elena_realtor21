import "./styles/fonts.css";
import "./styles/global.css";
import "./styles/services.css";

if (import.meta.env.DEV) {
  const { renderDevPage } = await import("./dev-entry");
  renderDevPage();
}

if (import.meta.env.PROD) {
  const { setupAnalytics } = await import("./analytics");
  setupAnalytics();
}
