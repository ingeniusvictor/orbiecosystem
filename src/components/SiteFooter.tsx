import { ArrowUpRight } from "lucide-react";
import { divisions } from "../content/routes";
import { channels } from "../content/contact";
export default function Footer({path="/"}:{path?:string}) {
  // Keep promotional social links away from all individual game pages, including the children's game.
  const showSocial=!path.startsWith("/juegos/");
  return <footer className="orbi-footer">
    <div className="orbi-wrap">
      <div className={"orbi-footer-grid"+(showSocial?" orbi-footer-with-social":"")}>
        <div className="orbi-footer-brand"><a href="/" className="orbi-brand"><img src="/assets/orbitron/logo.webp" alt="" width="44" height="44"/><span><b>ORBI</b><small>ECOSYSTEM</small></span></a><p>Software, inteligencia artificial, energía y videojuegos.<br/>Rancagua, Chile.</p></div>
        <div><h2>Divisiones</h2><ul>{divisions.map(d => <li key={d.id}><a href={d.path}>{d.title}</a></li>)}</ul></div>
        <div><h2>Empresa</h2><ul>{[...(showSocial?[{h:"/showroom",t:"Digital Showroom"}]:[]),{h:"/nosotros",t:"Nosotros"},{h:"/contacto",t:"Contacto"},{h:"/privacidad",t:"Privacidad"},{h:"/terminos",t:"Términos de uso"}].map(l => <li key={l.h}><a href={l.h}>{l.t}</a></li>)}</ul></div>
        {showSocial&&<div><h2>Canales oficiales</h2><ul className="orbi-footer-social">{Object.values(channels).map(c=><li key={c.name}><a href={c.href} target="_blank" rel="noopener noreferrer">{c.name}<ArrowUpRight size={15} aria-hidden="true"/></a></li>)}</ul></div>}
      </div>
      {path!=="/404"&&<div className="engagement-footer"><output data-orbi-visit-count>Visitas al sitio: —</output><a href="/privacidad#medicion">Medición anónima</a></div>}
      <p className="orbi-footer-legal">© ORBI Ecosystem SpA. Todos los derechos reservados.</p>
    </div>
  </footer>;
}
