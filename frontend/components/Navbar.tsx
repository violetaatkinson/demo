export default function Navbar() {
  return (
    <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
      <div className="flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-lambda-violet to-lambda-fuchsia text-sm font-bold text-white">
          λ
        </span>
        <span className="text-lg font-semibold text-lambda-ink">Lambda</span>
      </div>

      <nav className="hidden items-center gap-8 text-sm text-lambda-ink/80 md:flex">
        <a href="#" className="hover:text-lambda-ink">
          Sobre nosotros
        </a>
        <a href="#" className="hover:text-lambda-ink">
          Precios
        </a>
        <a href="#" className="flex items-center gap-1 hover:text-lambda-ink">
          Casos de uso
          <svg
            width="10"
            height="6"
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
            />
          </svg>
        </a>
      </nav>

      <a
        href="#contacto"
        className="rounded-full border border-black/10 bg-white px-5 py-2 text-sm font-medium text-lambda-ink shadow-sm transition-colors hover:bg-black/[0.03]"
      >
        Solicitar demo
      </a>
    </header>
  );
}