import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { divisions, type DivisionRoute } from "../content/routes";
import { DivisionArt } from "./DivisionVisual";

export default function DivisionJourney({current}:{current:DivisionRoute["id"]}) {
  const index=divisions.findIndex(d=>d.id===current);
  const previous=divisions[(index+divisions.length-1)%divisions.length];
  const next=divisions[(index+1)%divisions.length];
  return <section className="division-section cinema-journey" aria-labelledby="journey-title">
    <div className="cinema-journey-top"><h2 id="journey-title">Sigue explorando el universo.</h2><a className="orbi-text-link" href="/#divisiones">Ver todo el ecosistema <ArrowUpRight size={17} aria-hidden="true"/></a></div>
    <nav className="cinema-map" aria-label="Recorrido por las seis divisiones">
      {divisions.map(d=><a key={d.id} href={d.path} className={`accent-${d.id}`} aria-current={current===d.id?"page":undefined}><i aria-hidden="true"/><span>{d.title}</span></a>)}
    </nav>
    <div className="cinema-journey-portals">
      {[previous,next].map((d,i)=><a key={d.id} className={`cinema-destination accent-${d.id}`} href={d.path}>
        <DivisionArt division={d}/><div className="cinema-destination-shade"/>
        <div className="cinema-destination-copy"><p>{i===0?<ArrowLeft size={16} aria-hidden="true"/>:<ArrowRight size={16} aria-hidden="true"/>}{i===0?"División anterior":"Siguiente división"}</p><h3>{d.title}</h3><span>{d.summary}</span></div>
      </a>)}
    </div>
  </section>;
}
