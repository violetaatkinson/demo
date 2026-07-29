const items = [
  {
    icon: "🕊️",
    title: "Gana tranquilidad",
    description: "Olvídate de que algo importante se pierda o se quede sin hacer.",
  },
  {
    icon: "🔇",
    title: "Enfócate en lo importante",
    description: "Dedica tu tiempo a las tareas que de verdad necesitan a tu equipo.",
  },
  {
    icon: "✨",
    title: "Escala sin límites",
    description:
      "Haz crecer tu negocio sin tener que contratar a más gente para cada nueva tarea.",
  },
];

export default function Life() {
  return (
    <section className="relative overflow-hidden bg-lambda-cream px-6 py-24">
      <div className="mx-auto grid max-w-5xl items-start gap-12 md:grid-cols-2">
        <div>
          <h2 className="mb-4 font-serif text-4xl text-lambda-ink sm:text-5xl">
            Haz que el día a día
            <br />
            de tu equipo sea más sencillo
          </h2>
          <p className="max-w-sm text-lambda-muted">
            Todo es más fácil cuando las tareas repetitivas dejan de depender
            de las personas.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {items.map((item) => (
            <div key={item.title} className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white">
                {item.icon}
              </div>
              <div>
                <h3 className="mb-1 font-medium text-lambda-ink">
                  {item.title}
                </h3>
                <p className="text-sm text-lambda-muted">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}