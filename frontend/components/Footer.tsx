const columns = [
  {
    title: "EMPRESA",
    links: ["Sobre nosotros", "Blog", "Empleo", "Twitter", "Comunidad"],
  },
  {
    title: "SERVICIOS",
    links: ["Novedades", "Precios", "Soporte", "Casos de éxito"],
  },
  {
    title: "CASOS DE USO",
    links: ["Dirección", "Operaciones", "Ventas", "Atención al cliente"],
  },
];

export default function Footer() {
  return (
    <footer id="contacto" className="relative bg-lambda-cream px-6 pb-16 pt-10">
      <div className="mx-auto max-w-6xl border-t border-black/10 pt-12">
        <div className="grid gap-10 sm:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-lambda-violet to-lambda-fuchsia text-sm font-bold text-white">
                λ
              </span>
              <span className="text-lg font-semibold text-lambda-ink">
                Lambda
              </span>
            </div>
            <p className="mb-5 text-sm text-lambda-muted">
              Automatizaciones de IA a medida
            </p>
            <a
              href="#contacto"
              className="inline-block rounded-full border border-black/10 bg-white px-5 py-2 text-sm font-medium text-lambda-ink shadow-sm hover:bg-black/[0.03]"
            >
              Solicitar demo
            </a>
            <p className="mt-6 text-xs text-lambda-muted">
              © 2026 Lambda AI
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="mb-3 text-xs font-semibold tracking-wide text-lambda-muted">
                {col.title}
              </p>
              <ul className="flex flex-col gap-2 text-sm text-lambda-ink/80">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-lambda-ink">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl justify-end">
        <div className="rounded-lg border border-dashed border-black/15 bg-black/[0.03] px-4 py-2 text-xs text-lambda-muted">
          [Sello / Reconocimiento]
        </div>
      </div>
    </footer>
  );
}