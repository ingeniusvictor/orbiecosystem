import { Plus } from "lucide-react";
const questions = [
  ["¿Qué es ORBI Ecosystem?", "Una empresa chilena que desarrolla software, inteligencia artificial, energía solar y videojuegos."],
  ["¿Cuántas divisiones tiene ORBI?", "Seis: Development System, Corporate System, Academy, Instalaciones y Servicios, Sleep Frequencies y Game System."],
  ["¿Dónde están los videojuegos?", "En Game System encontrarás los títulos actuales, sus características y plataformas."],
  ["¿Cómo usa ORBI la inteligencia artificial?", "La IA recomienda; la persona decide. Buscamos herramientas útiles que mantengan el control humano."],
] as const;
export default function FotonPrimeSection() {
  return <section id="foton-prime" className="orbi-section orbi-faq">
    <div className="orbi-wrap orbi-faq-layout">
      <div><h2>Guía de ORBI</h2><p>Preguntas frecuentes.</p></div>
      <div className="orbi-faq-list">{questions.map(([question,answer]) => <details key={question}><summary>{question}<Plus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div>
    </div>
  </section>;
}
