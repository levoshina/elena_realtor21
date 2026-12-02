import "./styles/fonts.css";
import "./styles/global.css";
import "./styles/services.css";

function enableMenu() {
  const button = document.querySelector<HTMLButtonElement>(".menu-toggle");
  const navigation = document.getElementById("navigation");
  const caption = button?.querySelector(".menu-caption");
  const header = button?.closest("header");
  if (!button || !navigation || !caption || !header) return;

  const isOpen = () => button.getAttribute("aria-expanded") === "true";
  const setOpen = (open: boolean) => {
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "Закрыть меню" : "Меню");
    button.classList.toggle("is-open", open);
    navigation.classList.toggle("open", open);
    caption.textContent = open ? "Закрыть" : "Меню";
  };

  button.addEventListener("click", () => setOpen(!isOpen()));
  navigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      setOpen(false);
    }
  });
  header.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      setOpen(false);
      button.focus();
    }
  });
}

if (import.meta.env.DEV) {
  const { renderDevPage } = await import("./dev-entry");
  renderDevPage();
}
enableMenu();
