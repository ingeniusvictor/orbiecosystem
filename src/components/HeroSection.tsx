import { ArrowRight, ChevronDown, Play } from "lucide-react";

export default function HeroSection({ onPlayVideo }: { onPlayVideo: () => void }) {
  return <section id="hero" className="relative overflow-hidden border-b border-white/10 bg-[#050816]">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_45%,#172c61_0%,#050816_63%)]" />
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-overlay opacity-[0.055]" />
    <div className="relative mx-auto grid max-w-[1320px] items-center gap-8 px-5 py-14 sm:px-8 md:py-24 lg:grid-cols-[1fr_0.85fr]">
      <div className="space-y-6">
        <p className="text-sm font-semibold text-cyan-200">ORBI Ecosystem SpA · Chile</p>
        <h1 className="font-space text-5xl font-black leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">Creamos tecnología útil y mundos para jugar.</h1>
        <p className="max-w-2xl text-lg leading-8 text-slate-300">ORBI Ecosystem SpA es una empresa chilena que desarrolla software, inteligencia artificial, energía solar y videojuegos desde Rancagua.</p>
        <div className="flex flex-wrap gap-3">
          <a href="/juegos" className="orbitron-primary-action">Ver juegos <ArrowRight className="size-4" aria-hidden="true"/></a>
          <a href="#ecosystem-season-one" className="orbitron-secondary-action">Conocer las divisiones <ChevronDown className="size-4" aria-hidden="true"/></a>
          <button type="button" onClick={onPlayVideo} className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-cyan-200 hover:bg-white/5"><Play className="size-4" aria-hidden="true"/> Ver presentación</button>
        </div>
      </div>
      <div className="relative">
        <div aria-hidden="true" className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-blue-500/25 to-violet-500/20 blur-2xl" />
        <img src="/assets/games/orbi-dash.webp" alt="ORBI DASH, mundo del multiverso ORBI" className="relative w-full rounded-3xl border border-cyan-400/25 object-cover shadow-2xl" />
      </div>
    </div>
  </section>;
}
