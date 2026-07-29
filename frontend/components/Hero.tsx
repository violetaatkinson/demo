import ImagePlaceholder from "./ImagePlaceholder";
import Navbar from "./Navbar";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f2e3ee] via-[#ece3f5] to-[#e4ecf5]">
      <Navbar />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 pb-16 pt-8 text-center">
        <a
          href="#contacto"
          className="mb-8 flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-4 py-1.5 text-sm text-lambda-ink shadow-sm backdrop-blur"
        >
          <span aria-hidden="true">🪄</span>
          Ahora aceptamos nuevos proyectos
          <svg
            width="8"
            height="8"
            viewBox="0 0 10 6"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M1 1l4 4 4-4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              transform="rotate(-90 5 3)"
            />
          </svg>
        </a>

        <h1 className="font-serif text-5xl leading-[1.1] text-lambda-ink sm:text-6xl">
          IA <em className="italic">verdaderamente</em>
          <br />a medida para tu empresa
        </h1>

        <p className="mt-6 max-w-lg text-lg text-lambda-muted">
          Lambda es la agencia de IA que diseña, construye e integra
          automatizaciones a medida para tu empresa. Tu equipo se preguntará
          cómo conseguís hacer tanto.
        </p>

        <form className="mt-8 flex w-full max-w-md items-center rounded-full border border-black/10 bg-white p-1.5 shadow-sm">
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

        <p className="mt-4 flex items-center gap-1.5 text-xs text-lambda-muted">
          <span aria-hidden="true">📅</span>
          Respuesta en menos de 24 horas
        </p>
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 pb-24">
        <div className="relative">
          <ImagePlaceholder
            label="Captura de pantalla del dashboard / automatización de Lambda"
            className="mx-auto aspect-[16/10] w-full max-w-3xl rounded-2xl bg-white shadow-2xl"
          />
          <ImagePlaceholder
            label="Vista móvil"
            className="absolute -bottom-8 -right-2 hidden aspect-[9/19] w-40 rounded-[1.75rem] bg-white shadow-2xl sm:flex md:-right-6 md:w-48"
          />
        </div>

        <div className="relative z-10 mx-auto mt-10 flex w-fit items-center gap-1 rounded-full border border-black/10 bg-white p-1.5 shadow-sm">
          <span className="flex items-center gap-1.5 rounded-full bg-lambda-ink px-4 py-2 text-sm font-medium text-white">
            Automatizar
          </span>
          <span className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm text-lambda-muted">
            Analizar
          </span>
          <span className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm text-lambda-muted">
            Preguntar
          </span>
        </div>
      </div>
    </section>
  );
}