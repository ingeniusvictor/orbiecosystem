import { ArrowRight, Briefcase, Code2, Gamepad2, GraduationCap, Moon, Zap } from "lucide-react";
import { divisions } from "../content/routes";

const icons = [Code2, Briefcase, GraduationCap, Zap, Moon, Gamepad2];
const colors = ["text-violet-300","text-emerald-300","text-cyan-200","text-amber-200","text-blue-300","text-rose-300"];
export default function SeasonOneEcosystem() {
  return <section id="ecosystem-season-one" className="border-b border-white/10 bg-[#050816] py-16 md:py-24">
    <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
      <h2 className="font-space text-4xl font-bold tracking-tight sm:text-5xl">Seis divisiones. Un universo.</h2>
      <p className="mt-3 max-w-3xl text-lg leading-8 text-slate-300">Descubre cómo se conectan nuestros proyectos, herramientas y experiencias.</p>
      <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {divisions.map((division, index) => {const Icon = icons[index]; return <a key={division.id} href={division.path} className="group flex min-h-48 flex-col gap-3 rounded-2xl border border-slate-700 bg-slate-900/70 p-5 transition duration-200 hover:border-cyan-400 focus-visible:outline-2 focus-visible:outline-cyan-400">
          <Icon className={"size-8 " + colors[index]} aria-hidden="true" />
          <h3 className="font-space text-xl font-bold text-white">{division.title}</h3>
          <p className="leading-relaxed text-slate-300">{division.summary}</p>
          <span className="mt-auto inline-flex items-center gap-2 font-semibold text-cyan-200">Explorar <ArrowRight className="size-4" aria-hidden="true"/></span>
        </a>})}
      </div>
    </div>
  </section>;
}
