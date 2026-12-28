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
        <FooterInfo id="privacy" title="Политика конфиденциальности">
          <p>
            Оператор сайта elena-realtor.ru — {site.name}. По вопросам обработки
            данных, их исправления или удаления пишите на {email}.
          </p>
          <p>
            На сайте нет форм. При звонке, письме или переходе в мессенджер
            действуют правила выбранного сервиса. Контактные данные и содержание
            обращения нужны для ответа и консультации.
          </p>
          <h3>Аналитика и файлы cookie</h3>
          <p>
            Только с вашего согласия мы подключаем Яндекс Метрику (ООО «ЯНДЕКС»,
            Россия), чтобы оценить источники посещений и улучшить сайт. Сервис
            использует cookie, получает IP-адрес, сведения об устройстве и
            браузере, адреса страниц и источники переходов. Вебвизор записывает
            действия на странице, включая клики и прокрутку.
          </p>
          <p>
            Мы считаем нажатия на ссылки связи. Содержание разговоров и
            переписки через счётчик не передаётся.{" "}
            <a href="https://yandex.ru/legal/confidential/">Политика Яндекса</a>
            .
          </p>
          <p>
            Выбор хранится в браузере до изменения или очистки данных сайта.
            Отозвать согласие можно в разделе «Настройки cookie» внизу страницы.
            Это остановит дальнейший сбор данных. Сохранённые cookie можно
            удалить в браузере. Отказ не ограничивает доступ к сайту.
          </p>
        </FooterInfo>
        <button
          type="button"
          className="footer-link"
          id="cookie-settings"
          hidden
        >
          Настройки cookie
        </button>
      </div>
    </footer>
  );
}
