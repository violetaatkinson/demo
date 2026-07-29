const items = [
  {
    icon: "💻",
    title: "Tus datos son tuyos",
    description:
      "Toda la información se procesa bajo acuerdos de confidencialidad estrictos. Nunca compartimos tus datos con terceros.",
  },
  {
    icon: "☁️",
    title: "Sin dependencias innecesarias",
    description:
      "Integramos las herramientas que ya usas. No hace falta cambiar de sistema ni depender de un proveedor concreto.",
  },
  {
    icon: "🔒",
    title: "Control total de accesos",
    description:
      "Decides quién accede a cada automatización y cuándo. Ajustamos permisos siempre que lo necesites.",
  },
];

export default function Privacy() {
  return (
    <section className="bg-lambda-forest px-6 py-20 text-white">
      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
        <div>
          <h2 className="mb-4 font-serif text-4xl">
            Seguridad desde
            <br />
            el diseño
          </h2>
          <p className="mb-6 max-w-sm text-white/70">
            Trabajar con la información de tu empresa implica
            responsabilidad. La confidencialidad y la seguridad están en el
            centro de cómo construimos cada automatización.
          </p>
          <button
            type="button"
            className="rounded-full border border-white/30 px-6 py-2.5 text-sm font-medium text-white hover:bg-white/10"
          >
            Saber más
          </button>
        </div>

        <div className="flex flex-col gap-6">
          {items.map((item) => (
            <div key={item.title} className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
                {item.icon}
              </div>
              <div>
                <h3 className="mb-1 font-medium">{item.title}</h3>
                <p className="text-sm text-white/70">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}