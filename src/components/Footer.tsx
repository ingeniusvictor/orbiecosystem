import { divisions } from "../content/routes";

export default function Footer() {
  return <footer className="border-t border-white/10 bg-[#050816] py-12 text-slate-300">
    <div className="mx-auto grid max-w-6xl gap-9 px-5 sm:px-8 md:grid-cols-[1fr_1fr_1fr]">
      <div><a href="/" className="flex w-fit items-center gap-3"><img src="/assets/logo.jpeg" alt="" width="44" height="44" className="rounded-full"/><span className="font-orbitron text-lg font-bold text-white">ORBI Ecosystem</span></a><p className="mt-4 max-w-xs leading-7">Software, inteligencia artificial, energía y videojuegos. Rancagua, Chile.</p></div>
      <div><h2 className="mb-3 font-semibold text-white">Divisiones</h2><ul className="space-y-1">{divisions.map(d => <li key={d.id}><a className="inline-flex min-h-11 items-center hover:text-cyan-200 hover:underline" href={d.path}>{d.title}</a></li>)}</ul></div>
      <div><h2 className="mb-3 font-semibold text-white">Empresa</h2><ul className="space-y-1">{[{h:"/nosotros",t:"Nosotros"},{h:"/contacto",t:"Contacto"},{h:"/privacidad",t:"Privacidad"},{h:"/terminos",t:"Términos de uso"}].map(l => <li key={l.h}><a href={l.h} className="inline-flex min-h-11 items-center hover:text-cyan-200 hover:underline">{l.t}</a></li>)}</ul></div>
      <p className="border-t border-white/10 pt-5 text-sm md:col-span-3">© ORBI Ecosystem SpA. Todos los derechos reservados.</p>
    </div>
  </footer>;
}
