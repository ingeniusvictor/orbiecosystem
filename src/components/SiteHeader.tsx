import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { DivisionArt } from "./DivisionVisual";
import { divisions } from "../content/routes";

export default function Header({ path = "/" }: { path?: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdown = useRef<HTMLDetailsElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (dropdown.current?.open) { dropdown.current.open = false; dropdown.current.querySelector("summary")?.focus(); }
      if (mobileOpen) { setMobileOpen(false); menuButton.current?.focus(); }
    };
    const outside = (event: PointerEvent) => {
      if (dropdown.current?.open && !dropdown.current.contains(event.target as Node)) dropdown.current.open = false;
    };
    window.addEventListener("keydown", escape);
    window.addEventListener("pointerdown", outside);
    return () => { window.removeEventListener("keydown", escape); window.removeEventListener("pointerdown", outside); };
  }, [mobileOpen]);
  const links = [{name:"Inicio",href:"/"},{name:"Juegos",href:"/juegos"},{name:"FOTON",href:"/#foton-prime"},{name:"Nosotros",href:"/nosotros"},{name:"Contacto",href:"/contacto"}];
  const active = (href: string) => path === href || (href === "/juegos" && path.startsWith("/juegos/"));
  return <header className="orbi-header">
    <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-slate-800 focus:p-3 focus:text-white">Saltar al contenido</a>
    <div className="orbi-wrap orbi-header-inner">
      <a href="/" aria-label="ORBI ECOSYSTEM" className="orbi-brand"><img src="/assets/orbitron/logo.webp" alt="" width="44" height="44"/><span><b>ORBI</b><small>ECOSYSTEM</small></span></a>
      <nav aria-label="Navegación principal" className="orbi-desktop-nav">
        <a href="/" aria-current={active("/") ? "page" : undefined}>Inicio</a>
        <details ref={dropdown}><summary className={divisions.some(d=>active(d.path))?"cinema-nav-active":undefined}>Divisiones <ChevronDown size={15} aria-hidden="true"/></summary>
          <div className="orbi-megamenu">{divisions.map(d => <a key={d.id} href={d.path} className={`accent-${d.id}`} aria-current={active(d.path) ? "page" : undefined}><DivisionArt division={d} className="cinema-menu-art"/><span>{d.title}<small>{d.summary}</small></span><ArrowRight size={16} aria-hidden="true"/></a>)}</div>
        </details>
        {links.slice(1).map(l => <a key={l.href} href={l.href} aria-current={active(l.href) ? "page" : undefined}>{l.name}</a>)}
      </nav>
      <a href="/contacto" className="orbi-action primary orbi-header-action">Conversemos <ArrowRight size={16} aria-hidden="true"/></a>
      <button ref={menuButton} type="button" onClick={() => setMobileOpen(open => !open)} aria-expanded={mobileOpen} aria-controls="orbi-mobile-menu" aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"} className="orbi-mobile-toggle">{mobileOpen ? <X aria-hidden="true"/> : <Menu aria-hidden="true"/>}</button>
    </div>
    <nav id="orbi-mobile-menu" aria-label="Menú móvil" hidden={!mobileOpen} className="orbi-mobile-menu">
      <a href="/" onClick={() => setMobileOpen(false)} aria-current={active("/") ? "page" : undefined}>Inicio</a>
      <div className="orbi-mobile-divisions"><p>Divisiones</p>{divisions.map(d => <a key={d.id} href={d.path} className={`accent-${d.id}`} onClick={() => setMobileOpen(false)} aria-current={active(d.path) ? "page" : undefined}><span className="orbi-menu-dot"/>{d.title}</a>)}</div>
      {links.slice(1).map(l => <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)} aria-current={active(l.href) ? "page" : undefined}>{l.name}</a>)}
    </nav>
    <noscript><style>{".orbi-mobile-toggle{display:none!important}"}</style><details className="orbi-nojs-nav"><summary>Menú de ORBI</summary>{links.map(l => <a key={l.href} href={l.href}>{l.name}</a>)}{divisions.filter(d=>d.id!=="games").map(d=><a key={d.id} href={d.path}>{d.title}</a>)}</details></noscript>
  </header>;
}
