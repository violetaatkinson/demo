import ImagePlaceholder from "./ImagePlaceholder";

const testimonials = [
  {
    quote: "Lambda es un ejemplo perfecto de cómo la IA puede potenciar a un equipo.",
    name: "Marta Sánchez",
    role: "Directora de Operaciones, Nortia",
  },
  {
    quote:
      "Trabajar con Lambda ha sido una revelación en el uso de la IA en nuestro día a día.",
    name: "Álvaro Ibáñez",
    role: "Fundador de Kairós",
  },
  {
    quote: "Automatizaron en semanas procesos que llevábamos años posponiendo.",
    name: "Sofía Larrea",
    role: "COO en Devora",
  },
];

const logos = ["Medio 1", "Medio 2", "Medio 3", "Medio 4"];

export default function SocialProof() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg text-lambda-ink">
          Empresas que ya trabajan con Lambda para hacer más, en menos tiempo.
        </h2>
        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <button
            type="button"
            aria-label="Anterior"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 text-lambda-ink hover:bg-black/[0.03]"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Siguiente"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 text-lambda-ink hover:bg-black/[0.03]"
          >
            ›
          </button>
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2">
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="w-80 shrink-0 rounded-2xl border border-black/5 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
          >
            <p className="mb-4 text-lambda-ink/40 text-2xl leading-none">
              “
            </p>
            <p className="mb-6 text-lambda-ink">{t.quote}</p>
            <div className="flex items-center gap-3">
              <ImagePlaceholder
                label=""
                className="h-9 w-9 shrink-0 rounded-full"
              />
              <div className="text-sm">
                <p className="font-medium text-lambda-ink">{t.name}</p>
                <p className="text-lambda-muted">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-14 flex flex-col items-center gap-6 sm:flex-row sm:justify-center">
        <span className="shrink-0 text-sm text-lambda-muted">Como en</span>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {logos.map((logo) => (
            <ImagePlaceholder
              key={logo}
              label={logo}
              className="h-8 w-28 rounded-md"
            />
          ))}
        </div>
      </div>
    </section>
  );
}