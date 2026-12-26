import { ArrowUpRight, BriefcaseBusiness, Code2, Gamepad2, GraduationCap, Moon, Sun } from "lucide-react";
import { divisions, type DivisionRoute } from "../content/routes";
import { games, gamePath } from "../content/games";

const icons = { development: Code2, corporate: BriefcaseBusiness, academy: GraduationCap, services: Sun, sleep: Moon, games: Gamepad2 };

// El mosaico usa exactamente las imágenes del registro de los cuatro juegos principales.
export function GameCollage({ linked = true }: { linked?: boolean }) {
  return <div className="orbi-game-collage" aria-label="Cuatro mundos de ORBI">
    {games.slice(0,4).map(game => {
      const content = <><img src={game.image} alt="" loading="eager" /><span>{game.name}<ArrowUpRight size={15} aria-hidden="true"/></span></>;
      return linked
        ? <a className="orbi-collage-tile" key={game.slug} href={gamePath(game)}>{content}</a>
        : <div className="orbi-collage-tile" key={game.slug}>{content}</div>;
    })}
  </div>;
}

export function DivisionArt({ division, className = "" }: { division: DivisionRoute; className?: string }) {
  return <div aria-hidden="true" className={`orbi-division-art art-${division.id} ${className}`}>
    {division.id === "games" && <div className="orbi-game-art-grid">{games.slice(0,4).map(g => <img key={g.slug} src={g.image} alt="" loading="lazy"/>)}</div>}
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
