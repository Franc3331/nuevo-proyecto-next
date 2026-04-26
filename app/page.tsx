import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-950 font-sans antialiased text-white overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px]" />
      </div>

      <header className="relative z-10 w-full h-20 bg-neutral-950/50 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-8 lg:px-20">
        <h1 className="text-2xl font-bold tracking-tighter bg-gradient-to-r from-white to-white/50 bg-clip-text text-transparent">
          FRANCO
        </h1>
        <div className="flex gap-6 items-center">
          <Link href="/login" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
            Iniciar Sesión
          </Link>
          <Link 
            href="/register" 
            className="text-sm font-medium bg-white text-black px-5 py-2 rounded-full hover:bg-zinc-200 transition-all"
          >
            Regístrate
          </Link>
        </div>
      </header>

      <main className="relative z-10 flex flex-col items-center justify-center pt-32 pb-20 px-6 text-center">
        <div className="space-y-6 max-w-4xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-500 text-xs font-semibold tracking-widest uppercase">
            Nueva Plataforma 2026
          </span>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-tight bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent">
            Construye el futuro <br /> con elegancia.
          </h1>
          <p className="mx-auto max-w-2xl text-lg md:text-xl text-zinc-400 font-light leading-relaxed">
            Una experiencia premium diseñada para escalar tus ideas. Conéctate, crea y gestiona todo desde una interfaz minimalista y potente.
          </p>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row gap-4">
          <Link 
            href="/register" 
            className="group relative inline-flex h-14 items-center justify-center rounded-full bg-blue-600 px-10 text-base font-bold text-white transition-all hover:bg-blue-500 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]"
          >
            Comenzar ahora
            <svg className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
          <Link 
            href="/login" 
            className="inline-flex h-14 items-center justify-center rounded-full border border-white/10 bg-white/5 px-10 text-base font-bold text-white backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white/20"
          >
            Ver demo
          </Link>
        </div>

        {/* Decorative interface element */}
        <div className="mt-24 relative w-full max-w-5xl">
          <div className="absolute inset-0 bg-blue-600/20 blur-[100px] -z-10 rounded-full opacity-50" />
          <div className="bg-neutral-900/80 border border-white/10 rounded-2xl p-4 shadow-2xl backdrop-blur-xl">
            <div className="flex gap-2 mb-4 border-b border-white/5 pb-4 px-2">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>
            <div className="h-64 md:h-96 w-full bg-neutral-950/50 rounded-lg overflow-hidden flex items-center justify-center border border-white/5">
              <span className="text-zinc-700 font-mono text-sm">Dashboard Preview</span>
            </div>
          </div>
        </div>
      </main>

      <footer className="relative z-10 border-t border-white/5 py-12 px-8 lg:px-20 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-zinc-500 text-sm">© 2026 Franco. Todos los derechos reservados.</p>
        <div className="flex gap-8 text-zinc-500 text-sm">
          <a href="#" className="hover:text-white transition-colors">Privacidad</a>
          <a href="#" className="hover:text-white transition-colors">Términos</a>
          <a href="#" className="hover:text-white transition-colors">Contacto</a>
        </div>
      </footer>
    </div>
  );
}
