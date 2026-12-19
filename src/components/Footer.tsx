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
        <FooterInfo id="privacy" title="Политика обработки персональных данных">
          <p>
            Оператор персональных данных — {site.name}. Эта политика описывает
            работу сайта и обработку обращений за консультацией.
          </p>
          <h3>Посещение сайта</h3>
          <p>
            На сайте нет форм для заявок. При загрузке страниц хостинг получает
            технические данные запроса, включая IP-адрес. Хостинг может вести
            журналы запросов для обеспечения работы и безопасности сайта.
          </p>
          <h3>Аналитика</h3>
          <p>
            С вашего согласия Яндекс.Метрика и Google Analytics используют
            cookie и получают данные об устройстве, источнике перехода,
            просмотрах и нажатиях на кнопки связи. Вебвизор Яндекса записывает
            действия на странице. Это помогает оценивать посещаемость и улучшать
            сайт. Выбор сохраняется в браузере. Изменить его можно внизу
            страницы через «Настройки аналитики».
          </p>
          <h3>Обращения за консультацией</h3>
          <p>
            Если вы звоните или пишете, я использую сообщённые вами имя,
            контактные данные и содержание обращения, чтобы ответить на вопрос,
            договориться о консультации или обсудить заключение договора по
            вашей инициативе.
          </p>
          <p>
            Ссылки на почту и мессенджеры открывают соответствующие приложения
            или сайты. Сообщение отправляете вы. Эти сервисы обрабатывают данные
            по собственным правилам.
          </p>
          <h3>Основания и сроки обработки</h3>
          <p>
            Основание обработки — ваше согласие либо необходимость заключить
            договор по вашей инициативе или исполнить его. Данные обрабатываются
            до достижения цели обращения или отзыва согласия, если закон или
            договор не предусматривает другого основания для их хранения.
          </p>
          <h3>Защита данных и ваши права</h3>
          <p>
            Сайт использует HTTPS для защиты соединения. Переписка с клиентами
            на сайте не публикуется. Чтобы узнать, какие данные обрабатываются,
            запросить их исправление, блокирование или удаление либо отозвать
            согласие, напишите на {email}.
          </p>
        </FooterInfo>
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
        <button
          hidden
          id="analytics-settings"
          type="button"
          className="footer-link"
        >
          Настройки аналитики
        </button>
      </div>
      <section hidden id="analytics-notice" aria-label="Настройки аналитики">
        <p>
          Разрешить cookie Яндекс.Метрики и Google Analytics для статистики
          посещений и кликов? Вебвизор Яндекса будет записывать действия на
          странице.
        </p>
        <button type="button" className="button" value="yes">
          Разрешить
        </button>
        <button type="button" className="button" value="no">
          Отказаться
        </button>
      </section>
    </footer>
  );
}
