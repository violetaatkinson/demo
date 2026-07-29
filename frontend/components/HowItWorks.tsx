const steps = [
  {
    icon: "↓",
    title: "Analizamos tu negocio",
    description:
      "Estudiamos cómo trabaja tu equipo hoy y detectamos qué tareas se pueden automatizar sin fricción.",
  },
  {
    icon: "🔒",
    title: "Diseñamos la automatización",
    description:
      "Creamos el flujo de IA a medida, lo probamos contigo y lo ajustamos hasta que encaje con tu operativa.",
  },
  {
    icon: "✦",
    title: "La ponemos en marcha",
    description:
      "Tu equipo empieza a trabajar con la automatización activa, con soporte continuo de nuestro lado.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-lambda-cream px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-serif text-4xl text-lambda-ink sm:text-5xl">
          Cómo trabajamos
        </h2>
        <p className="mx-auto mt-4 max-w-md text-lambda-muted">
          Diseñamos, construimos e integramos automatizaciones de IA a
          medida, pensadas para tu negocio.
        </p>
      </div>

      <div className="mx-auto mt-14 grid max-w-4xl gap-10 sm:grid-cols-3">
        {steps.map((step, i) => (
          <div key={step.title} className="text-center">
            <div className="relative mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-black/10 bg-white text-lambda-ink">
              {step.icon}
              <span className="absolute -bottom-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-lambda-ink text-[10px] font-medium text-white">
                {i + 1}
              </span>
            </div>
            <h3 className="mb-2 font-medium text-lambda-ink">{step.title}</h3>
            <p className="text-sm text-lambda-muted">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}