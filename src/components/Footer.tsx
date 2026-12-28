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
            При открытии сайта мы подключаем Яндекс Метрику (ООО «ЯНДЕКС»,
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
            По умолчанию включены статистика и Вебвизор. Изменить выбор можно в
            разделе «Настройки cookie» внизу страницы. Выбор хранится в браузере
            до изменения или очистки данных сайта. Сохранённые cookie можно
            удалить в браузере. Отказ не ограничивает доступ к сайту.
          </p>
        </FooterInfo>
        <FooterInfo id="cookie-settings" title="Настройки cookie">
          <p>
            Яндекс Метрика использует cookie для статистики посещений и кликов.
            Вебвизор дополнительно записывает действия на странице, включая
            клики и прокрутку.
          </p>
          <label>
            Аналитика сайта
            <select id="analytics-mode">
              <option value="basic">Только статистика</option>
              <option value="yes">Статистика и Вебвизор</option>
              <option value="no">Отключить аналитику</option>
            </select>
          </label>
          <p id="storage-error" role="status" hidden>
            Чтобы сохранить выбор, разрешите хранение данных сайта в браузере.
          </p>
          <button type="button" className="button" id="save-analytics">
            Сохранить
          </button>{" "}
        </FooterInfo>
      </div>
    </footer>
  );
}
