import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { divisions, getRoute } from "../content/routes";
import { games, gamePath, labConcepts, type Game } from "../content/games";
import { PVMETRICS_PATH } from "../content/site";
import { DivisionArt, DivisionPortals, GameCollage } from "./DivisionVisual";

export function GameCards({ selected = games }: { selected?: readonly Game[] }) {
  return <div className="orbi-catalog">
    {selected.map(game => <a key={game.slug} href={gamePath(game)} className="orbi-catalog-card">
      <img src={game.image} alt={game.imageAlt} loading="lazy"/>
      <div><p className="orbi-catalog-status">{game.genre}{game.status && " · " + game.status}</p><h2>{game.name}</h2><p>{game.tagline}</p><span>Conocer el juego <ArrowUpRight size={17} aria-hidden="true"/></span></div>
    </a>)}
  </div>;
}

export default function SitePages({ path }: { path: string }) {
  const route = getRoute(path);
  const division = divisions.find(item => item.path === route.path);
  const game = games.find(item => gamePath(item) === route.path);
  return <div className="orbi-wrap orbi-inner-page">
    <a href={game ? "/juegos" : "/"} className="orbi-breadcrumb"><ArrowLeft className="size-4" aria-hidden="true" />{game ? "Todos los juegos" : "Inicio"}</a>
    {game ? <article>
      <div className="orbi-game-detail">
        <div className="space-y-5">
          <p className="text-cyan-200">{game.genre}{game.status && " · " + game.status}</p>
          <h1 className="orbi-page-title">{game.name}</h1>
          <p className="text-2xl text-slate-200">{game.tagline}</p>
          {game.description.map(text => <p key={text} className="text-base leading-8 text-slate-300">{text}</p>)}
          {game.playUrl && <a href={game.playUrl} className="orbi-action primary">Jugar <ArrowRight className="size-4" aria-hidden="true" /></a>}
        </div>
        <img className="orbi-detail-image" src={game.image} alt={game.imageAlt} />
      </div>
      <section className="mt-14 space-y-5">
        <h2 className="font-space text-3xl font-bold text-white">Características</h2>
        <ul className="grid gap-3 sm:grid-cols-2">{game.features.map(item => <li key={item} className="rounded-xl border border-slate-700 bg-slate-900 p-4 text-slate-200">{item}</li>)}</ul>
        {game.platforms.length > 0 && <p className="text-slate-300">Plataformas: {game.platforms.join(", ")}.</p>}
        {game.slug === "orbi-blocks-kids" && <p className="max-w-3xl rounded-xl border border-cyan-400/30 bg-cyan-400/5 p-5 text-slate-200">Para madres, padres y cuidadores: acompaña la exploración digital y elige los momentos de juego con tus hijos. Blocks Kids no tiene anuncios ni registro.</p>}
        <a href="/privacidad" className="inline-flex min-h-11 items-center text-cyan-200 underline">Privacidad</a>
      </section>
      <section className="mt-16 space-y-6"><h2 className="text-3xl font-bold">Otros juegos de ORBI</h2><GameCards selected={games.filter(g => g.slug !== game.slug)} /></section>
    </article> : route.path === "/juegos" ? <>
      <section className="orbi-game-landing accent-games">
        <div className="orbi-game-landing-copy"><p className="orbi-eyebrow"><span/> ORBI Ecosystem</p><h1>Game <em>System.</em></h1><p className="orbi-lead">{division?.description}</p><a href="#catalogo" className="orbi-action primary">Explorar juegos <ArrowRight size={18} aria-hidden="true"/></a></div>
        <GameCollage/>
      </section>
      <section id="catalogo" className="orbi-catalog-section"><h2 className="orbi-section-title">Explora los <em>mundos ORBI.</em></h2><GameCards/></section>
      <section className="mt-14"><h2 className="text-3xl font-bold">Ideas en el laboratorio</h2><ul className="mt-5 flex flex-wrap gap-3">{labConcepts.map(name => <li key={name} className="rounded-xl border border-slate-700 px-4 py-3 text-slate-300">ORBI {name} · Concepto</li>)}</ul></section>
    </> : division ? <>
      <section className={`orbi-division-landing accent-${division.id}`}>
        <DivisionArt division={division} className="orbi-division-hero-art"/>
        <div className="orbi-division-hero-copy"><p className="orbi-eyebrow"><span/> ORBI Ecosystem</p><h1>{division.title}</h1><p className="orbi-division-summary">{division.summary}</p><p className="orbi-lead">{division.description}</p>
        {division.id === "corporate" && <a href={PVMETRICS_PATH} className="orbi-action primary">Ficha de ORBI PVMetrics IA <ArrowUpRight size={17} aria-hidden="true"/></a>}
        </div>
      </section>
      <section className="orbi-section orbi-explore-division"><h2 className="orbi-section-title">Explora el <em>ecosistema.</em></h2><DivisionPortals excluded={division.id}/></section>
    </> : <>
      <div className={`orbi-editorial-page ${route.path === "/nosotros" ? "orbi-about-page" : ""}`}>
        <h1 className="orbi-page-title">{route.title}</h1>
        {route.path === "/nosotros" ? <>
          <p className="text-lg leading-8 text-slate-300">ORBI Ecosystem SpA es una empresa chilena fundada en 2026 en Rancagua. Su universo reúne seis divisiones que conectan software, inteligencia artificial, educación, energía solar, bienestar digital y videojuegos.</p>
          <h2 className="text-2xl font-bold">Nuestro principio</h2><p className="text-lg leading-8 text-slate-300">La IA recomienda; la persona decide. Construimos tecnología orientada a necesidades reales y experiencias originales.</p>
        </> : route.path === "/contacto" ? <p className="text-lg leading-8 text-slate-300">ORBI Ecosystem SpA tiene sede en Rancagua, Chile. El sitio presenta las divisiones, los proyectos y el universo de la empresa.</p>
        : route.path === "/privacidad" ? <>
          <h2 className="text-2xl font-bold">Sitio corporativo</h2><p className="text-lg leading-8 text-slate-300">La presentación corporativa no requiere registro ni solicita datos en formularios. Las páginas de juegos describen experiencias de ORBI y sus plataformas.</p>
          <h2 className="text-2xl font-bold">Blocks Kids</h2><p className="text-lg leading-8 text-slate-300">Blocks Kids no requiere registro y guarda las construcciones en el dispositivo. No tiene publicidad.</p>
        </> : route.path === "/terminos" ? <p className="text-lg leading-8 text-slate-300">El sitio presenta los proyectos y contenidos de ORBI Ecosystem SpA. Los estados de los proyectos describen su etapa de desarrollo y no representan una promesa de lanzamiento. El contenido original de ORBI pertenece a ORBI Ecosystem SpA.</p>
        : <><p className="text-xl leading-8 text-slate-300">Esta dirección no corresponde a una página del ecosistema.</p><a href="/juegos" className="orbi-action primary">Ver juegos <ArrowRight className="size-4" aria-hidden="true" /></a></>}
      </div>
    </>}
  </div>;
}
