import { illustrations } from "../data/visuals";
import { SectionBackground } from "./SectionBackground";
import { ServiceIcon } from "./ServiceIcon";

const steps = [
  {
    icon: "chat",
    title: "Вы оставляете заявку",
    text: "Позвоните или напишите мне в мессенджере. Коротко расскажите, что хотите купить или продать.",
  },
  {
    icon: "calendar",
    title: "Выбираем время",
    text: "Договоримся, когда и как вам удобнее пообщаться: по телефону или при личной встрече.",
  },
  {
    icon: "people",
    title: "Бесплатная консультация",
    text: "Обсудим вашу ситуацию и сроки. Отвечу на вопросы и предложу план действий.",
  },
  {
    icon: "document",
    title: "Заключаем договор",
    text: "Согласуем, какую работу я беру на себя, сколько она стоит и как вы её оплачиваете. Закрепим условия в договоре.",
  },
  {
    icon: "briefcase",
    title: "Готовлю сделку",
    text: "Подбираю недвижимость или ищу покупателя, организую показы и веду переговоры. Держу вас в курсе.",
  },
  {
    icon: "home",
    title: "Проводим сделку",
    text: "Сопровождаю вас при подписании договора купли-продажи, расчётах и подаче документов на регистрацию права.",
  },
] as const;

export function WorkProcess() {
  return (
    <section
      id="process"
      className="section work-process"
      aria-labelledby="process-title"
    >
      <div className="container">
        <div className="process-heading service-heading">
          <SectionBackground image={illustrations.processPlanner} />
          <div className="service-overview">
            <h2 id="process-title">Как я работаю</h2>
            <p className="service-subtitle">
              Шесть шагов от первой заявки до сделки
            </p>
          </div>
        </div>
        <ol className="work-steps" role="list">
          {steps.map(({ title, text, icon }, index) => (
            <li key={title}>
              <div className="detail-heading">
                <span className="detail-icon">
                  <ServiceIcon name={icon} />
                </span>
                <span className="step-number">Шаг {index + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
