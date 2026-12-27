import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { divisions, getRoute } from "../content/routes";
import { games, gamePath } from "../content/games";
import { PVMETRICS_PATH } from "../content/site";
import { DivisionArt, DivisionPortals } from "./DivisionVisual";
import { GameCatalog, GameDetail } from "./GamePages";

export default function SitePages({ path }: { path: string }) {
  const route = getRoute(path);
  const division = divisions.find(item => item.path === route.path);
  const game = games.find(item => gamePath(item) === route.path);
  return <div className="orbi-wrap orbi-inner-page">
    <a href={game ? "/juegos" : "/"} className="orbi-breadcrumb"><ArrowLeft className="size-4" aria-hidden="true" />{game ? "Todos los juegos" : "Inicio"}</a>
    {game ? <GameDetail game={game}/> : route.path === "/juegos" ? <GameCatalog/> : division ? <>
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
