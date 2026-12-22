import type { ReactNode } from "react";
import { site } from "../data/site";

function FooterInfo({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <>
      <button type="button" className="footer-link" popoverTarget={id}>
        {title}
      </button>
      <section
        id={id}
        className="footer-info"
        popover="auto"
        role="dialog"
        aria-labelledby={`${id}-title`}
      >
        <h2 id={`${id}-title`}>{title}</h2>
        {children}
        <button
          type="button"
          className="button"
          popoverTarget={id}
          popoverTargetAction="hide"
        >
          Закрыть
        </button>
      </section>
    </>
  );
}

export function Footer() {
  const email = <a href={`mailto:${site.email}`}>{site.email}</a>;
  return (
    <footer className="footer container">
      <p className="footer-meta">
        ©&nbsp;{new Date().getFullYear()} {site.name}
        <br />
        {site.profession}
      </p>
      <div className="footer-links">
        <FooterInfo id="owner" title="Сведения о владельце сайта">
          <p>
            {site.name}
            <br />
            {site.profession}
          </p>
          <p>
            Электронная почта: {email}
            <br />
            Телефон: <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
          </p>
          <p>{site.hours}.</p>
        </FooterInfo>
      </div>
    </footer>
  );
}
