import { ArrowRight, ArrowUpRight, Fingerprint, ShieldCheck, Wrench } from "lucide-react";
import { games, gamePath } from "../content/games";
import { gameThumb } from "./DivisionVisual";
import { PVMETRICS_PATH } from "../content/site";

export function FeaturedGames() {
  return <section className="orbi-section orbi-showcase-section">
    <div className="orbi-wrap">
      <div className="orbi-section-head"><h2>El universo <em>en movimiento.</em></h2><a href="/juegos" className="orbi-text-link">Todos los juegos <ArrowRight size={18} aria-hidden="true"/></a></div>
      <div className="orbi-featured-games">
        {games.slice(0,3).map((game,index) => <a href={gamePath(game)} key={game.slug} className="orbi-feature-game">
          <img src={gameThumb(game.image,680)} srcSet={`${gameThumb(game.image,360)} 360w, ${gameThumb(game.image,680)} 680w`} sizes={index===0 ? "(max-width: 600px) 90vw, 60vw" : "(max-width: 600px) 44vw, 40vw"} alt={game.imageAlt} loading="lazy" decoding="async"/>
          <div className="orbi-feature-game-info">
            <p>{game.genre}{game.status && " · " + game.status}</p>
            <h3>{game.name}</h3><span>{game.tagline}</span>
          </div><ArrowUpRight className="orbi-feature-arrow" size={22} aria-hidden="true"/>
        </a>)}
      </div>
    </div>
  </section>;
}

export function ProductShowcase() {
  return <section id="pvmetrics-showcase" className="orbi-section orbi-product-section">
    <div className="orbi-wrap orbi-product-layout">
      <div className="orbi-product-art" role="img" aria-label="Demostración local de ORBI PVMetrics IA con datos sintéticos"><img src="/assets/divisions/projects/pvmetrics.webp" alt="Captura de la demo local de ORBI PVMetrics IA con datos sintéticos" loading="lazy" decoding="async"/><span className="orbi-image-caption">Demo local · datos sintéticos</span></div>
      <div className="orbi-product-copy">
        <p className="orbi-eyebrow"><span/> Corporate System</p>
        <h2>Tecnología aplicada <em>a la energía.</em></h2>
        <p className="orbi-product-name">ORBI PVMetrics IA</p>
        <p className="orbi-lead">Conoce Climate Recovery Edition, una propuesta para identificar pérdidas fotovoltaicas recuperables y priorizar el mantenimiento.</p>
        <a className="orbi-action secondary" href={PVMETRICS_PATH}>Conocer PVMetrics IA <ArrowUpRight size={18} aria-hidden="true"/></a>
        <a className="orbi-text-link" href="/climate-recovery#synthetic-demo">Escenario demostrativo (datos sintéticos) <ArrowRight size={16} aria-hidden="true"/></a>
      </div>
    </div>
  </section>;
}
const principles = [
  {Icon: Wrench, title: "Necesidades reales", text: "Nacemos de problemas reales de terreno."},
  {Icon: ShieldCheck, title: "Control humano", text: "La IA recomienda; la persona decide."},
  {Icon: Fingerprint, title: "Identidad propia", text: "Creamos soluciones y experiencias originales."},
];
export function Principles() {
  return <section className="orbi-section orbi-principles">
    <div className="orbi-wrap">
      <div className="orbi-section-head"><h2>Tecnología <em>con propósito.</em></h2><a className="orbi-text-link" href="/nosotros">Conoce ORBI Ecosystem <ArrowRight size={17} aria-hidden="true"/></a></div>
      <div className="orbi-principle-grid">{principles.map(({Icon,title,text}) => <div key={title}><Icon size={27} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></div>)}</div>
      <div className="orbi-contact-cta"><div><h3>Conversemos.</h3><p>ORBI Ecosystem SpA · Rancagua, Chile</p></div><a href="/contacto" className="orbi-action primary">Contacto <ArrowRight size={18} aria-hidden="true"/></a></div>
    </div>
  </section>;
}
