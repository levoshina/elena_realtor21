import { faq } from "../data/faq";

export function Faq() {
  return (
    <section
      id="faq"
      className="section faq container"
      aria-labelledby="faq-title"
    >
      <h2 id="faq-title">Частые вопросы</h2>
      <div>
        {faq.map(({ id, question, answer }) => (
          <details key={id} id={`faq-${id}`}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
