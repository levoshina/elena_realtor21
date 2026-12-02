import { site } from "../data/site";

export function Header() {
  return (
    <header className="header container">
      <a className="brand" href="#top">
        <span className="brand-copy">
          <span className="brand-name">{site.profession}</span>
        </span>
      </a>
      <button
        type="button"
        className="menu-toggle"
        aria-expanded="false"
        aria-controls="navigation"
        aria-label="Меню"
      >
        <span className="menu-symbol" aria-hidden="true">
          <span />
          <span />
        </span>
        <span className="menu-caption" aria-hidden="true">
          Меню
        </span>
      </button>
      <nav
        id="navigation"
        className="navigation"
        aria-label="Основная навигация"
      >
        {[
          ["purchase", "Покупка/Продажа недвижимости"],
          ["mortgage", "Одобрение ипотеки"],
          ["insurance", "Страхование"],
          ["contacts", "Контакты"],
        ].map(([id, label]) => (
          <a key={id} href={`#${id}`}>
            {label}
            <span className="nav-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        ))}
      </nav>
      {site.phone && (
        <a className="header-phone button" href={`tel:${site.phone}`}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path
              d="m8 3 3 5-3 2c1 3 3 5 6 6l2-3 5 3c-1 5-4 6-9 3S3 11 3 7s2-4 5-4Z"
              strokeLinejoin="round"
            />
          </svg>
          <span className="header-call-copy">
            <strong>{site.phoneDisplay}</strong>
          </span>
        </a>
      )}
    </header>
  );
}
