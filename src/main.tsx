import "./styles/fonts.css";
import "./styles/global.css";
import "./styles/services.css";
import { setupAnalytics } from "./analytics";

if (import.meta.env.DEV) {
  const { renderDevPage } = await import("./dev-entry");
  renderDevPage();
}

setupAnalytics();
