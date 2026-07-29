import ImagePlaceholder from "./ImagePlaceholder";

const testimonials = [
  {
    title:
      "Con Lambda conectamos todo nuestro equipo comercial en una sola automatización.",
    description:
      "Queríamos dejar de perder tiempo pasando datos a mano entre herramientas. Ahora todo fluye solo y el equipo se centra en vender.",
    name: "Elena Ruiz",
    role: "Responsable Comercial en Vantia",
  },
  {
    title:
      "Es como tener superpoderes: nunca se nos escapa un detalle y no perdemos tiempo en tareas repetitivas.",
    description:
      "Nos resulta mucho más fácil priorizar cuando sabemos que lo rutinario está cubierto por la automatización.",
    name: "Nico Beltrán",
    role: "Cofundador de Tilo",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-lambda-lavender px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-serif text-4xl text-lambda-ink sm:text-5xl">
          Para empresas que quieren
          <br />
          <em className="italic">trabajar más inteligente</em>, mejor, más
          rápido
        </h2>
      </div>

      <div className="mx-auto mt-14 grid max-w-3xl gap-6 sm:grid-cols-2">
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="flex flex-col rounded-2xl bg-white p-7 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
          >
            <p className="mb-3 text-lambda-ink/30 text-2xl leading-none">
              “
            </p>
            <h3 className="mb-3 text-lg font-medium text-lambda-ink">
              {t.title}
            </h3>
            <p className="mb-6 text-sm text-lambda-muted">{t.description}</p>
            <div className="mt-auto flex items-center gap-3">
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

      <div className="mt-10 flex justify-center">
        <button
          type="button"
          className="rounded-full border border-black/10 bg-white px-6 py-2.5 text-sm font-medium text-lambda-ink shadow-sm hover:bg-black/[0.03]"
        >
          Ver más
        </button>
      </div>
    </section>
  );
}