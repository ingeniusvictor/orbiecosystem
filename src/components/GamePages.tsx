import DivisionJourney from "./DivisionJourney";
import DivisionScene from "./DivisionScene";
import { ArrowRight, ArrowUpRight, BookOpen, Box, ChevronDown, Gamepad2, Layers3, MonitorSmartphone } from "lucide-react";
import { games, gamePath, labConcepts, type Game } from "../content/games";
import { GameCollage } from "./DivisionVisual";
import { divisions } from "../content/routes";
import { GameWorldSelector, GameGallery } from "./GameExperience";
import { GameReach, GameReachComparison } from "./EngagementStats";
import { useArtDepth } from "./DivisionExperience";

function GameStatus({ game }: { game: Game }) {
  return game.status ? <span className="game-state"><span aria-hidden="true"/>{game.status}</span> : null;
}

export function GameCards({ selected = games, compact = false }: { selected?: readonly Game[]; compact?: boolean }) {
  return <div className={"game-cards" + (compact ? " game-cards-compact" : "")}>
    {selected.map(game => <a key={game.slug} href={gamePath(game)} className={`game-card game-accent-${game.accent}`}>
      <div className="game-card-art"><img src={game.image} alt={game.imageAlt} loading="lazy" /><GameStatus game={game}/></div>
      <div className="game-card-body">
        <p className="game-genre">{game.genre}</p>
        <h3>{game.name}</h3><p className="game-card-tagline">{game.tagline}</p>
        {!compact && <p className="game-card-summary">{game.summary}</p>}
        <span className="game-card-link">Conocer el juego <ArrowUpRight size={18} aria-hidden="true"/></span>
      </div>
    </a>)}
  </div>;
}

export function GameCatalog() {
  const ref = useArtDepth<HTMLElement>();
  const division = divisions.find(d => d.id === "games");
  const main = games.filter(g => g.status !== "En desarrollo");
  const development = games.filter(g => g.status === "En desarrollo");
  return <div className="game-system-page">
    <section ref={ref} className="orbi-game-landing game-cinematic accent-games">
      <div className="orbi-game-landing-copy"><p className="orbi-eyebrow"><span/> ORBI Ecosystem</p><h1>Game <em>System.</em></h1><p className="orbi-lead">{division?.description}</p><div className="scene-hero-actions"><a href="#catalogo" className="orbi-action primary">Explorar juegos <ArrowRight size={18} aria-hidden="true"/></a><a href="#escena-3d" className="orbi-action secondary"><Box size={18} aria-hidden="true"/> Explorar en 3D</a></div></div>
      <div className="game-energy-wrap"><div className="division-energy-field energy-games" aria-hidden="true"><i/><i/><i/></div><GameCollage/></div>
    </section>
    <section id="catalogo" className="game-section game-catalog-section">
      <div className="game-section-heading"><div><p className="game-genre">Multiverso ORBI</p><h2>Elige tu experiencia.</h2></div><p>Acción, estrategia, arcade, construcción libre y ajedrez cinematográfico. Descubre cinco experiencias del universo ORBI.</p></div>
      <GameWorldSelector games={main}/>
      <a className="orbi-action secondary" style={{marginTop:"18px"}} href="/showroom#games">Explorar juegos en el Showroom <ArrowUpRight size={18} aria-hidden="true"/></a>
    </section>
    <GameReachComparison/>
    <DivisionScene id="games"/>
    {development.length > 0 && <section className="game-section">
      <div className="game-section-heading"><div><p className="game-genre">En desarrollo</p><h2>El próximo desafío.</h2></div><p>Conoce la dirección del proyecto mientras su experiencia sigue evolucionando.</p></div>
      {development.map(game => <a key={game.slug} href={gamePath(game)} className={`game-development game-accent-${game.accent}`}>
        <img src={game.image} alt={game.imageAlt} loading="lazy"/><div><GameStatus game={game}/><h3>{game.name}</h3><p>{game.summary}</p><span className="game-card-link">Conocer el proyecto <ArrowUpRight size={18} aria-hidden="true"/></span></div>
      </a>)}
    </section>}
    <section className="game-section game-lab">
      <div><h2>Ideas en el laboratorio</h2><p>Conceptos del universo ORBI, no juegos anunciados.</p></div>
      <ul>{labConcepts.map(name => <li key={name}>ORBI {name} <span>Concepto</span></li>)}</ul>
    </section>
    <DivisionJourney current="games"/>
  </div>;
}

export function GameDetail({ game }: { game: Game }) {
  return <article className={`game-detail-page game-accent-${game.accent}`}>
    <header className="game-hero">
      <div className="game-hero-content">
        <p className="game-genre"><Gamepad2 size={19} aria-hidden="true"/> {game.genre}</p>
        <GameStatus game={game}/>
        <h1>{game.name}</h1><p className="game-hero-tagline">{game.tagline}</p>
        <p className="game-hero-summary">{game.summary}</p>
        {game.platforms.length > 0 && <p className="game-platform"><MonitorSmartphone size={19} aria-hidden="true"/>{game.platforms.join(" · ")}</p>}
        <div className="game-hero-actions">
          {game.playUrl ? <a className="orbi-action primary" href={game.playUrl}>Jugar <ArrowUpRight size={18} aria-hidden="true"/></a> : <a href="#como-jugar" className="orbi-action primary">{game.status === "En desarrollo" ? "Conocer la propuesta" : "Cómo se juega"} <ArrowRight size={18} aria-hidden="true"/></a>}
          {game.gallery.length > 0 && <a href="#galeria" className="orbi-action secondary">Ver galería</a>}
        </div>
        <GameReach slug={game.slug}/>
      </div>
      <figure className="game-hero-art"><img src={game.image} alt={game.imageAlt} fetchPriority="high"/><figcaption>{game.imageAlt}</figcaption></figure>
    </header>
    <nav className="game-section-nav" aria-label="Secciones de la ficha">
      <a href="#sobre-el-juego">Sobre el juego</a><a href="#como-jugar">Cómo se juega</a>
      {game.gallery.length > 0 && <a href="#galeria">Galería</a>}
      <a href="#preguntas">Preguntas frecuentes</a>
    </nav>
    <section id="sobre-el-juego" className="game-section game-about">
      <div className="game-about-copy"><p className="game-genre">El universo</p><h2>Sobre el juego</h2>{game.description.map(text => <p key={text}>{text}</p>)}</div>
      <aside className="game-facts" aria-label="Características y público">
        <h2><Layers3 size={23} aria-hidden="true"/> Características</h2>
        <ul>{game.features.map(feature => <li key={feature}><span aria-hidden="true"/>{feature}</li>)}</ul>
        <div><h3>Para quién</h3><p>{game.audience}</p></div>
      </aside>
    </section>
    <section id="como-jugar" className="game-section">
      <div className="game-section-heading"><div><p className="game-genre"><BookOpen size={19} aria-hidden="true"/> Guía de inicio</p><h2>{game.status === "En desarrollo" ? "Cómo está planteado" : "Cómo se juega"}</h2></div></div>
      <ol className="game-steps">{game.howTo.map(step => <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
    </section>
    {game.gallery.length > 0 && <section id="galeria" className="game-section">
      <div className="game-section-heading"><div><h2>Galería de {game.name}</h2></div><p>{game.mediaNote ?? (game.status === "En desarrollo" ? "Capturas del prototipo en desarrollo." : "Capturas de la experiencia real.")}</p></div>
      <GameGallery game={game}/>
    </section>}
    {game.slug === "orbi-blocks-kids" && <section className="game-section game-parent-note">
      <div><h2>Para madres, padres y cuidadores</h2><p>Acompaña a los niños durante la exploración digital y elige con ellos los momentos de juego. Blocks Kids no tiene anuncios ni registro y guarda las construcciones en el mismo dispositivo.</p></div>
      <a className="orbi-action secondary" href="/privacidad">Información de privacidad <ArrowRight size={18} aria-hidden="true"/></a>
    </section>}
    {game.playUrl && <section className="game-section game-parent-note" id="comunidad"><div><h2>{game.slug==="orbi-blocks-kids"?"Canal privado para cuidadores":"Comunidad y opiniones"}</h2><p>{game.slug==="orbi-blocks-kids"?"Las personas adultas pueden compartir sugerencias y reportes en privado.":"Valora tu experiencia, comparte sugerencias o reporta errores."}</p></div><a className="orbi-action secondary" href={"/api/community?game="+game.slug}>Abrir comunidad <ArrowRight size={18} aria-hidden="true"/></a></section>}
    <section id="preguntas" className="game-section game-faq-layout">
      <div><h2>Preguntas frecuentes</h2><p>Conoce la experiencia antes de empezar.</p><a className="game-privacy-link" href="/privacidad">Política de privacidad <ArrowUpRight size={16} aria-hidden="true"/></a></div>
      <div className="game-faq">{game.faq.map(item => <details key={item.question}><summary>{item.question}<ChevronDown size={21} aria-hidden="true"/></summary><p>{item.answer}</p></details>)}</div>
    </section>
    <section className="game-section">
      <div className="game-section-heading"><h2>Otros juegos de ORBI</h2><a className="game-privacy-link" href="/juegos">Ver catálogo <ArrowRight size={18} aria-hidden="true"/></a></div>
      <GameCards selected={games.filter(g => g.slug !== game.slug)} compact/>
    </section>
  </article>;
}
