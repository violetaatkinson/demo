import ImagePlaceholder from "./ImagePlaceholder";

const features = [
  {
    eyebrow: "ATENCIÓN AL CLIENTE",
    title: "Automatiza el soporte con respuestas al nivel de una persona",
    description:
      "Tu IA responde consultas, resuelve dudas y escala los casos importantes sin que nadie tenga que estar pendiente todo el día.",
    bullets: [
      "Sin operadores extra",
      "Respuestas al instante",
      "En cualquier canal",
      "Se integra con tu CRM",
    ],
    imageLabel: "Captura del asistente respondiendo a un cliente",
  },
  {
    eyebrow: "PROCESOS INTERNOS",
    title: "Evita tareas repetitivas y errores humanos",
    description:
      "Conectamos tus herramientas para que los datos se muevan solos entre sistemas, sin copiar y pegar ni procesos perdidos.",
    bullets: [
      "Cero tareas manuales",
      "Cero errores de copiado",
      "Todo tu proceso respaldado",
      "Recupera cualquier flujo",
    ],
    imageLabel: "Captura del flujo de automatización conectando herramientas",
  },
  {
    eyebrow: "ASISTENTE IA",
    title: "Un asistente que encuentra información, redacta y resume por ti",
    description:
      "Tu equipo cuenta con un asistente que conoce tu negocio, gestiona tareas, redacta comunicaciones y resume información clave al instante.",
    bullets: [
      "Redacción automática de emails",
      "Resuelve dudas al momento",
      "Tu ChatGPT a medida",
      "Resume información compleja",
    ],
    imageLabel: "Captura del asistente redactando y resumiendo",
  },
];

export default function Features() {
  return (
    <section className="bg-lambda-mist px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-serif text-4xl text-lambda-ink sm:text-5xl">
          Elimina las tareas
          <br />
          que frenan a tu equipo
        </h2>
      </div>

      <div className="mx-auto mt-16 flex max-w-5xl flex-col gap-24">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="grid items-center gap-10 md:grid-cols-2"
          >
            <div>
              <p className="mb-2 text-xs font-semibold tracking-wide text-lambda-muted">
                {feature.eyebrow}
              </p>
              <h3 className="mb-3 text-2xl font-medium text-lambda-ink">
                {feature.title}
              </h3>
              <p className="mb-5 text-lambda-muted">{feature.description}</p>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-lambda-ink">
                {feature.bullets.map((bullet) => (
                  <span key={bullet} className="flex items-center gap-2">
                    <span className="text-lambda-muted">✓</span>
                    {bullet}
                  </span>
                ))}
              </div>
            </div>
            <ImagePlaceholder
              label={feature.imageLabel}
              className="aspect-[4/3] w-full rounded-2xl bg-white shadow-sm"
            />
          </div>
        ))}
      </div>
    </section>
  );
}