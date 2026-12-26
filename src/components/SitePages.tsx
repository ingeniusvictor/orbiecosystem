import { ArrowLeft, ArrowRight, Gamepad2 } from "lucide-react";
import { divisions, getRoute } from "../content/routes";
import { games, gamePath, labConcepts, type Game } from "../content/games";
import { PVMETRICS_PATH } from "../content/site";

export function GameCards({ selected = games }: { selected?: readonly Game[] }) {
  return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {selected.map(game => <a key={game.slug} href={gamePath(game)} className="group overflow-hidden rounded-3xl border border-slate-700 bg-slate-900/70 transition hover:border-cyan-400 focus-visible:outline-2 focus-visible:outline-cyan-400">
      <img src={game.image} alt={game.imageAlt} className="aspect-video w-full object-cover" loading="lazy" />
      <div className="p-5 space-y-3">
        <p className="text-sm text-cyan-200">{game.genre}{game.status && " · " + game.status}</p>
        <h2 className="font-space text-2xl font-bold text-white">{game.name}</h2>
        <p className="text-base leading-relaxed text-slate-300">{game.tagline}</p>
        <span className="inline-flex items-center gap-2 font-semibold text-cyan-200">Conocer el juego <ArrowRight className="size-4" aria-hidden="true" /></span>
      </div>
    </a>)}
  </div>;
}

export default function SitePages({ path }: { path: string }) {
  const route = getRoute(path);
  const division = divisions.find(item => item.path === route.path);
  const game = games.find(item => gamePath(item) === route.path);
  return <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 md:py-20">
    <a href={game ? "/juegos" : "/"} className="mb-8 inline-flex min-h-11 items-center gap-2 text-cyan-200 hover:underline"><ArrowLeft className="size-4" aria-hidden="true" />{game ? "Todos los juegos" : "Inicio"}</a>
    {game ? <article>
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div className="space-y-5">
          <p className="text-cyan-200">{game.genre}{game.status && " · " + game.status}</p>
          <h1 className="font-space text-4xl font-bold tracking-tight text-white sm:text-6xl">{game.name}</h1>
          <p className="text-2xl text-slate-200">{game.tagline}</p>
          {game.description.map(text => <p key={text} className="text-base leading-8 text-slate-300">{text}</p>)}
          {game.playUrl && <a href={game.playUrl} className="orbitron-primary-action">Jugar <ArrowRight className="size-4" aria-hidden="true" /></a>}
        </div>
        <img className="w-full rounded-3xl border border-slate-700 object-cover" src={game.image} alt={game.imageAlt} />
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
      <div className="mb-10 max-w-3xl space-y-4">
        <Gamepad2 className="size-10 text-cyan-300" aria-hidden="true" />
        <h1 className="font-space text-5xl font-bold">ORBI Game System</h1>
        <p className="text-lg leading-8 text-slate-300">{division?.description}</p>
      </div>
      <GameCards />
      <section className="mt-14"><h2 className="text-3xl font-bold">Ideas en el laboratorio</h2><ul className="mt-5 flex flex-wrap gap-3">{labConcepts.map(name => <li key={name} className="rounded-xl border border-slate-700 px-4 py-3 text-slate-300">ORBI {name} · Concepto</li>)}</ul></section>
    </> : <>
      <div className="max-w-3xl space-y-6">
        <h1 className="font-space text-4xl font-bold tracking-tight text-white sm:text-6xl">{division ? "ORBI " + division.title : route.title}</h1>
        {division ? <>
          <p className="text-xl text-cyan-200">{division.summary}</p>
          <p className="text-lg leading-9 text-slate-300">{division.description}</p>
          {division.id === "corporate" && <a href={PVMETRICS_PATH} className="orbitron-primary-action">Ficha de ORBI PVMetrics IA <ArrowRight className="size-4" aria-hidden="true"/></a>}
          <h2 className="pt-5 text-2xl font-bold">Explora el ecosistema</h2>
          <ul className="grid gap-3">{divisions.filter(item => item.id !== division.id).map(item => <li key={item.id}><a href={item.path} className="inline-flex min-h-11 items-center gap-2 text-cyan-200 hover:underline">{item.title} <ArrowRight className="size-4" aria-hidden="true" /></a></li>)}</ul>
        </> : route.path === "/nosotros" ? <>
          <p className="text-lg leading-8 text-slate-300">ORBI Ecosystem SpA es una empresa chilena fundada en 2026 en Rancagua. Su universo reúne seis divisiones que conectan software, inteligencia artificial, educación, energía solar, bienestar digital y videojuegos.</p>
          <h2 className="text-2xl font-bold">Nuestro principio</h2><p className="text-lg leading-8 text-slate-300">La IA recomienda; la persona decide. Construimos tecnología orientada a necesidades reales y experiencias originales.</p>
        </> : route.path === "/contacto" ? <p className="text-lg leading-8 text-slate-300">ORBI Ecosystem SpA tiene sede en Rancagua, Chile. El sitio presenta las divisiones, los proyectos y el universo de la empresa.</p>
        : route.path === "/privacidad" ? <>
          <h2 className="text-2xl font-bold">Sitio corporativo</h2><p className="text-lg leading-8 text-slate-300">La presentación corporativa no requiere registro ni solicita datos en formularios. Las páginas de juegos describen experiencias de ORBI y sus plataformas.</p>
          <h2 className="text-2xl font-bold">Blocks Kids</h2><p className="text-lg leading-8 text-slate-300">Blocks Kids no requiere registro y guarda las construcciones en el dispositivo. No tiene publicidad.</p>
        </> : route.path === "/terminos" ? <p className="text-lg leading-8 text-slate-300">El sitio presenta los proyectos y contenidos de ORBI Ecosystem SpA. Los estados de los proyectos describen su etapa de desarrollo y no representan una promesa de lanzamiento. El contenido original de ORBI pertenece a ORBI Ecosystem SpA.</p>
        : <><p className="text-xl leading-8 text-slate-300">Esta dirección no corresponde a una página del ecosistema.</p><a href="/juegos" className="orbitron-primary-action">Ver juegos <ArrowRight className="size-4" aria-hidden="true" /></a></>}
      </div>
    </>}
  </div>;
}
