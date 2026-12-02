import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./styles/fonts.css";
import "./styles/global.css";
import "./styles/services.css";

const root = document.getElementById("root")!;
if (root.hasChildNodes()) {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}
