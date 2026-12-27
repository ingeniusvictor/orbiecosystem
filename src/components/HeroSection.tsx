import { ArrowRight, ChevronDown, Play } from "lucide-react";

export default function HeroSection({ onPlayVideo }: { onPlayVideo: () => void }) {
  return <section id="hero" className="orbi-cinematic-hero">
    <div className="orbi-hero-art" aria-hidden="true"><picture><source media="(min-width: 601px)" srcSet="/assets/orbitron/core.webp"/><img src="/assets/orbitron/core-mobile.webp" alt="" width="1560" height="878" fetchPriority="high" decoding="sync"/></picture><div className="orbi-core-fallback"><i/><i/><i/></div></div>
    <div className="orbi-wrap orbi-hero-content">
      <div className="orbi-hero-copy">
        <p className="orbi-eyebrow"><span/> ORBI Ecosystem SpA · Chile</p>
        <h1>Creamos tecnología útil y <em>mundos para jugar.</em></h1>
        <p className="orbi-lead">ORBI Ecosystem SpA es una empresa chilena que desarrolla software, inteligencia artificial, energía solar y videojuegos desde Rancagua.</p>
        <div className="orbi-actions">
          <a href="/juegos" className="orbi-action primary">Ver juegos <ArrowRight size={18} aria-hidden="true"/></a>
          <a href="#ecosystem-season-one" className="orbi-action secondary">Conocer las divisiones <ChevronDown size={17} aria-hidden="true"/></a>
        </div>
        <button type="button" onClick={onPlayVideo} className="orbi-watch"><span><Play size={15} fill="currentColor" aria-hidden="true"/></span> Ver presentación</button>
        <noscript><style>{".orbi-watch[type=button]{display:none}"}</style><a className="orbi-watch" href="/assets/videos/orbi-intro.mp4">Ver presentación (video)</a></noscript>
      </div>
    </div>
  </section>;
}
