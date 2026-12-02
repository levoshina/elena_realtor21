import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import App from "./App";

export function renderDevPage() {
  const root = createRoot(document.getElementById("root")!);
  flushSync(() => root.render(<App />));
}
