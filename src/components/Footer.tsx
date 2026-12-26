import { divisions } from "../content/routes";
export default function Footer() {
  return <footer className="orbi-footer">
    <div className="orbi-wrap">
      <div className="orbi-footer-grid">
        <div className="orbi-footer-brand"><a href="/" className="orbi-brand"><img src="/assets/orbitron/logo.webp" alt="" width="44" height="44"/><span><b>ORBI</b><small>ECOSYSTEM</small></span></a><p>Software, inteligencia artificial, energía y videojuegos.<br/>Rancagua, Chile.</p></div>
        <div><h2>Divisiones</h2><ul>{divisions.map(d => <li key={d.id}><a href={d.path}>{d.title}</a></li>)}</ul></div>
        <div><h2>Empresa</h2><ul>{[{h:"/nosotros",t:"Nosotros"},{h:"/contacto",t:"Contacto"},{h:"/privacidad",t:"Privacidad"},{h:"/terminos",t:"Términos de uso"}].map(l => <li key={l.h}><a href={l.h}>{l.t}</a></li>)}</ul></div>
      </div>
      <p className="orbi-footer-legal">© ORBI Ecosystem SpA. Todos los derechos reservados.</p>
    </div>
  </footer>;
}
