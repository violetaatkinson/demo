export default function CTA() {
  return (
    <section className="bg-lambda-cream px-6 pb-6">
      <div className="mx-auto max-w-5xl rounded-3xl bg-white px-6 py-20 text-center shadow-sm">
        <h2 className="font-serif text-4xl text-lambda-ink sm:text-5xl">
          Empieza a automatizar
          <br />
          tu empresa hoy
        </h2>

        <form className="mx-auto mt-8 flex w-full max-w-md items-center rounded-full border border-black/10 bg-white p-1.5 shadow-sm">
          <input
            type="email"
            placeholder="Tu email de trabajo"
            className="w-full bg-transparent px-4 py-2 text-sm text-lambda-ink placeholder:text-lambda-muted focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full bg-gradient-to-r from-lambda-violet to-lambda-fuchsia px-5 py-2.5 text-sm font-medium text-white shadow-md transition-opacity hover:opacity-90"
          >
            Solicitar demo
          </button>
        </form>

        <p className="mt-4 text-xs text-lambda-muted">
          Respuesta en menos de 24 horas
        </p>
      </div>
    </section>
  );
}