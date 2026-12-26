import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { divisions } from "../content/routes";

export default function Header({ path = "/" }: { path?: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdown = useRef<HTMLDetailsElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (dropdown.current?.open) {
          dropdown.current.open = false;
          dropdown.current.querySelector("summary")?.focus();
        }
        if (mobileOpen) {
          setMobileOpen(false);
          menuButton.current?.focus();
        }
      }
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [mobileOpen]);
  const navigation = [
    { name: "Inicio", href: "/" }, { name: "Juegos", href: "/juegos" },
    { name: "Nosotros", href: "/nosotros" }, { name: "Contacto", href: "/contacto" }
  ];
  const navLink = "inline-flex min-h-11 items-center rounded-xl px-3 text-base font-medium text-slate-200 hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400";
  return <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050816]/95 backdrop-blur-xl">
    <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-slate-800 focus:p-3 focus:text-white">Saltar al contenido</a>
    <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
      <a href="/" aria-label="ORBI Ecosystem, inicio" className="flex shrink-0 items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-cyan-400">
        <img src="/assets/logo.jpeg" alt="" width="44" height="44" className="h-11 w-11 rounded-full object-contain" />
        <div><span className="block font-orbitron text-lg font-bold tracking-wider">ORBI</span><span className="block text-xs text-cyan-200">Ecosystem</span></div>
      </a>
      <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex">
        <a href="/" aria-current={path === "/" ? "page" : undefined} className={navLink}>Inicio</a>
        <details ref={dropdown} className="relative">
          <summary className={navLink + " cursor-pointer list-none gap-1"}>Divisiones <ChevronDown className="size-4" aria-hidden="true" /></summary>
          <div className="absolute left-0 top-full mt-2 grid w-64 gap-1 rounded-2xl border border-slate-700 bg-slate-950 p-2 shadow-2xl">
            {divisions.map(d => <a key={d.id} href={d.path} aria-current={path === d.path ? "page" : undefined} className={navLink}>{d.title}</a>)}
          </div>
        </details>
        {navigation.slice(1).map(link => <a key={link.href} href={link.href} aria-current={path === link.href ? "page" : undefined} className={navLink}>{link.name}</a>)}
      </nav>
      <a href="/juegos" className="hidden min-h-11 items-center gap-2 rounded-xl bg-cyan-300 px-5 font-bold text-slate-950 hover:bg-cyan-200 lg:inline-flex">Ver juegos <ArrowRight className="size-4" aria-hidden="true"/></a>
      <button ref={menuButton} onClick={() => setMobileOpen(open => !open)} aria-expanded={mobileOpen} aria-controls="orbi-mobile-menu" aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-slate-700 lg:hidden focus-visible:outline-2 focus-visible:outline-cyan-400">{mobileOpen ? <X aria-hidden="true"/> : <Menu aria-hidden="true"/>}</button>
    </div>
    <nav id="orbi-mobile-menu" aria-label="Menú móvil" hidden={!mobileOpen} className="max-h-[75vh] overflow-y-auto border-t border-white/10 bg-[#050816] px-4 py-3 lg:hidden">
      <a href="/" onClick={() => setMobileOpen(false)} className={navLink + " w-full"}>Inicio</a>
      <div className="border-y border-slate-800 py-2"><p className="px-3 py-2 text-sm font-semibold text-cyan-200">Divisiones</p>{divisions.map(d => <a key={d.id} onClick={() => setMobileOpen(false)} href={d.path} className={navLink + " w-full pl-6"}>{d.title}</a>)}</div>
      {navigation.slice(1).map(link => <a key={link.href} onClick={() => setMobileOpen(false)} href={link.href} className={navLink + " w-full"}>{link.name}</a>)}
    </nav>
  </header>;
}
