import Link from "next/link";

export const metadata = {
  title: "Login | Cloudium Labs",
  description: "Acceso a la Intranet Corporativa de Cloudium Labs.",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-paper flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link href="/" className="flex justify-center items-center gap-2 mb-8 hover:opacity-80 transition-opacity">
          <div className="relative flex h-8 w-8 items-center justify-center bg-ink text-lime">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 19h-9a4 4 0 1 1 .6-7.96A6 6 0 0 1 20 13a4 4 0 0 1-3 6Z" />
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-2xl tracking-tight text-ink">Cloudium Labs</span>
          </div>
        </Link>
        <h2 className="mt-6 text-center text-2xl font-bold leading-9 tracking-tight text-ink font-display">
          Acceso a la Intranet Corporativa
        </h2>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-[480px]">
        <div className="bg-paper px-6 py-12 shadow-sm sm:px-12 border border-ink/20 relative">
          {/* Corner marks to match branding */}
          <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-ink" />
          <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-ink" />
          <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-ink" />
          <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-ink" />

          <form className="space-y-6" action="#" method="POST">
            <div>
              <label htmlFor="email" className="block text-sm font-medium leading-6 text-ink label-mono">
                Email corporativo
              </label>
              <div className="mt-2">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="block w-full border-0 py-2.5 px-3 text-ink shadow-sm ring-1 ring-inset ring-ink/30 bg-transparent placeholder:text-ink/40 focus:ring-2 focus:ring-inset focus:ring-cobalt sm:text-sm sm:leading-6 transition-all outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium leading-6 text-ink label-mono">
                Contraseña
              </label>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  className="block w-full border-0 py-2.5 px-3 text-ink shadow-sm ring-1 ring-inset ring-ink/30 bg-transparent placeholder:text-ink/40 focus:ring-2 focus:ring-inset focus:ring-cobalt sm:text-sm sm:leading-6 transition-all outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="text-sm leading-6 w-full text-right">
                <a href="#" className="font-medium text-ink/60 hover:text-cobalt transition-colors label-mono text-xs">
                  ¿Olvidaste tu contraseña?
                </a>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="btn-ed btn-ed--lime w-full justify-center"
              >
                Entrar al Dashboard
              </button>
            </div>
          </form>
        </div>
        
        <p className="mt-8 text-center text-xs text-ink/50 label-mono">
          Solo para personal autorizado. CLOUD-AUTH-SYS
        </p>
      </div>
    </div>
  );
}
