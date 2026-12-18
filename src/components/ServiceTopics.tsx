import { ServiceIcon, type ServiceIconName } from "./ServiceIcon";
const mortgageIcons: ServiceIconName[] = [
  "wallet",
  "people",
  "home",
  "document",
];

const propertyIcons = [
  // Новостройки
  "M3 53h58M9 53V21h18v32M14 21v-5h8v5M27 53V10h24v43M32 10V5h14v5M15 28h6m-6 7h6m-6 7h6M34 17h3m5 0h3m-11 7h3m5 0h3m-11 7h3m5 0h3m-11 7h3m5 0h3M35 53v-8h8v8M51 31h6v22",
  // Вторичное жильё
  "M4 53h56M10 53V19h44v34M7 19l9-10h32l9 10ZM24 9V5h5v4M16 25h8v7h-8zM40 25h8v7h-8zM16 40h8v7h-8zM40 40h8v7h-8zM29 53V41a3 3 0 0 1 6 0v12M29 25h6v7h-6zM7 35h50",
  // Дома и коттеджи
  "M3 53h58M5 31 27 11l22 20M11 26v27m32 0V26M33 16h13l13 15H43m12 0v22M20 53V34h14v19m-7-19v19m-7-10h14M24 24h6v5h-6zM40 16V9h5v7",
  // Земельные участки
  "M22 30 4 39l28 15 28-15-19-9M4 39v5l28 15 28-15v-5M32 54v5M31 38S19 24 19 17a12 12 0 0 1 24 0c0 7-12 21-12 21ZM36 17a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM24 40l7 4 7-4",
  // Коммерческая недвижимость
  "M4 53h56M10 53V32m44 0v21M12 18v-8h40v8M5 27l7-9h40l7 9M5 27a5.4 5.4 0 0 0 10.8 0 5.4 5.4 0 0 0 10.8 0 5.4 5.4 0 0 0 10.8 0 5.4 5.4 0 0 0 10.8 0 5.4 5.4 0 0 0 10.8 0ZM16 27l4-9m7 9 1-9m9 9-1-9m12 9-4-9M16 38h17v10H16zM39 53V38h9v15",
];
export function ServiceTopics({
  id,
  label,
  topics,
  notes,
}: {
  id: string;
  label: string;
  topics: string[];
  notes: string[];
}) {
  return (
    <div className={`service-topics service-topics--${id}`}>
      <div className="topics-main">
        <h3 className="topics-label">{label}</h3>
        <ul className="topic-list">
          {topics.map((topic, i) => (
            <li key={topic}>
              <span className="topic-icon">
                {id === "purchase" ? (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 64 64"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={propertyIcons[i]} />
                  </svg>
                ) : (
                  <ServiceIcon name={mortgageIcons[i]} />
                )}
              </span>
              <span>{topic}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="topics-notes">
        {id === "purchase" && <ServiceIcon name="chat" />}
        {notes.map((note, i) => (
          <p
            className={
              id === "mortgage" && i === notes.length - 1
                ? "bank-decision"
                : undefined
            }
            key={note}
          >
            {id === "mortgage" && i === notes.length - 1 && (
              <span className="bank-decision-label">Решение банка</span>
            )}
            {note}
          </p>
        ))}
      </div>
    </div>
  );
}
