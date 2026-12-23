import "./faq.css";

/** Questions et réponses en grand, une ligne par question. */
export default function Faq({ titre, questions }: { titre: string; questions: { q: string; a: string }[] }) {
  return (
    <section id="faq" className="ac-faq" data-ton="clair">
      <h2>{titre}</h2>
      <div>
        {questions.map((f) => (
          <details key={f.q} name="questions">
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export const faqLd = (questions: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: questions.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
