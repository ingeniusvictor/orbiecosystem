import { ArrowUpRight, BriefcaseBusiness, Code2, Gamepad2, GraduationCap, Moon, Sun } from "lucide-react";
import { divisions, type DivisionRoute } from "../content/routes";
import { games, gamePath } from "../content/games";

export const gameThumb = (src:string, width:360|680) => src.replace(/\.webp$/, `-${width}.webp`);

const icons = { development: Code2, corporate: BriefcaseBusiness, academy: GraduationCap, services: Sun, sleep: Moon, games: Gamepad2 };

// Mosaico editorial: el nuevo título protagoniza la portada sin ocultar los cuatro anteriores.
const collageGames = [...games].sort((a,b) => Number(b.slug === "orbi-nexus-chess") - Number(a.slug === "orbi-nexus-chess"));
export function GameCollage({ linked = true }: { linked?: boolean }) {
  return <div className="orbi-game-collage" aria-label="Cinco mundos de ORBI">
    {collageGames.map(game => {
      const content = <><img src={gameThumb(game.image,680)} srcSet={`${gameThumb(game.image,360)} 360w, ${gameThumb(game.image,680)} 680w`} sizes={game.slug === "orbi-nexus-chess" ? "(max-width: 1000px) 90vw, 680px" : "(max-width: 640px) 44vw, (max-width: 1000px) 45vw, 400px"} alt="" loading="eager" decoding="async" /><span>{game.name}<ArrowUpRight size={15} aria-hidden="true"/></span></>;
      return linked
        ? <a className="orbi-collage-tile" key={game.slug} href={gamePath(game)}>{content}</a>
        : <div className="orbi-collage-tile" key={game.slug}>{content}</div>;
    })}
  </div>;
}

export function DivisionArt({ division, className = "" }: { division: DivisionRoute; className?: string }) {
  const eager = className.includes("orbi-division-hero-art");
  return <div aria-hidden="true" className={`orbi-division-art art-${division.id} ${className}`}>
    {division.id !== "games" && <img className="orbi-division-art-img" src={`/assets/orbitron/${division.id}.webp`} alt="" loading={eager ? "eager" : "lazy"} decoding="async" fetchPriority={eager ? "high" : "auto"}/>}
    {division.id === "games" && <div className="orbi-game-art-grid">{collageGames.map(g => <img key={g.slug} src={gameThumb(g.image,360)} alt="" loading="lazy" decoding="async"/>)}</div>}
  </div>;
}

export function DivisionPortals({ excluded }: { excluded?: string }) {
  return <div className="orbi-portals">
    {divisions.filter(d => d.id !== excluded).map(division => {
      const Icon = icons[division.id];
      return <a key={division.id} href={division.path} className={`orbi-portal accent-${division.id}`}>
        <DivisionArt division={division}/>
        <div className="orbi-portal-shade" />
        <div className="orbi-portal-content">
          <Icon size={23} className="orbi-portal-icon" aria-hidden="true"/>
          <div><h3>{division.title}</h3><p>{division.summary}</p></div>
          <ArrowUpRight size={20} className="orbi-portal-arrow" aria-hidden="true"/>
        </div>
      </a>;
    })}
  </div>;
}
