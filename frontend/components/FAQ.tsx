const questions = [
  "¿Cómo funciona el proceso de automatización?",
  "¿Cuánto tiempo tarda una implementación?",
  "¿Qué herramientas podéis integrar?",
  "¿Qué necesito para empezar?",
  "¿Dónde van mis datos?",
];

export default function FAQ() {
  return (
    <section className="bg-lambda-cream px-6 py-24">
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="mb-3 font-serif text-3xl text-lambda-ink">FAQ</h2>
          <p className="text-lambda-muted">
            Visita nuestro{" "}
            <a href="#" className="text-lambda-ink underline">
              centro de ayuda
            </a>{" "}
            para ponerte en contacto. Respondemos rápido.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {questions.map((question) => (
            <details
              key={question}
              className="group rounded-xl border border-black/10 bg-white px-5 py-4"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium text-lambda-ink">
                {question}
                <span className="text-lambda-muted transition-transform group-open:rotate-180">
                  ⌄
                </span>
              </summary>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}