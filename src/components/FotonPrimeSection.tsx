import { Sparkles } from "lucide-react";
const questions = [
  ["¿Qué es ORBI Ecosystem?", "Una empresa chilena que desarrolla software, inteligencia artificial, energía solar y videojuegos."],
  ["¿Cuántas divisiones tiene ORBI?", "Seis: Development System, Corporate System, Academy, Instalaciones y Servicios, Sleep Frequencies y Game System."],
  ["¿Dónde están los videojuegos?", "En Game System encontrarás los títulos actuales, sus características y plataformas."],
  ["¿Cómo usa ORBI la inteligencia artificial?", "La IA recomienda; la persona decide. Buscamos herramientas útiles que mantengan el control humano."],
] as const;
export default function FotonPrimeSection() {
  return <section id="foton-prime" className="border-y border-white/10 bg-slate-950 py-14">
    <div className="mx-auto max-w-4xl px-5 sm:px-8">
      <Sparkles className="size-7 text-cyan-200" aria-hidden="true"/>
      <h2 className="mt-4 font-space text-3xl font-bold">Guía de ORBI</h2>
      <p className="mt-3 text-slate-300">Respuestas escritas a preguntas frecuentes sobre el ecosistema.</p>
      <div className="mt-6 divide-y divide-slate-700 rounded-2xl border border-slate-700 bg-slate-900/60">{questions.map(([question,answer]) => <details key={question} className="p-5"><summary className="cursor-pointer font-semibold text-white">{question}</summary><p className="mt-3 leading-7 text-slate-300">{answer}</p></details>)}</div>
    </div>
  </section>;
}
