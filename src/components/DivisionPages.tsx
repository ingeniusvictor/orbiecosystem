import { useState } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, ChevronDown, Droplets, Headphones, Layers3, Play, Radio, Sun, Workflow } from "lucide-react";
import { divisions, type DivisionRoute } from "../content/routes";
import { academyEditions, corporateProjects, creativeEditions, developmentProjects, digitalTwin, divisionEditorial, serviceLines, serviceProjects, sleepTracks, socialGuide, type DivisionId, type Edition, type Project } from "../content/divisions";
import { DivisionArt, DivisionPortals } from "./DivisionVisual";

function ProjectStatus({status}:{status:Project["status"]}) {
  return <span className="division-status"><span aria-hidden="true"/>{status}</span>;
}
function ProjectCard({project,featured=false}:{project:Project;featured?:boolean}) {
  return <article className={`division-project ${featured?"division-project-featured":""}`}>
    {project.image&&<figure className="division-project-media"><img src={project.image} alt={project.alt??project.name} loading="lazy"/>{project.caption&&<figcaption>{project.caption}</figcaption>}</figure>}
    <div className="division-project-body">
      <p className="division-kicker">{project.category}</p>
      <ProjectStatus status={project.status}/>
      <h3>{project.name}</h3><p>{project.description}</p>
      <ul className="division-project-features">{project.features.map(f=><li key={f}>{f}</li>)}</ul>
      <div className="division-project-actions">
        {project.action&&<a className="orbi-action primary" href={project.action.href}>{project.action.label}<ArrowRight size={17} aria-hidden="true"/></a>}
        {project.source&&<a className="division-link" href={project.source} target="_blank" rel="noopener noreferrer">Ver proyecto <ArrowUpRight size={16} aria-hidden="true"/></a>}
      </div>
    </div>
  </article>;
}
function EditionCard({edition,featured=false}:{edition:Edition;featured?:boolean}) {
  return <article className={`division-edition ${featured?"division-edition-featured":""}`}>
    <div className="division-edition-meta"><span>{edition.series}</span><time>{edition.date}</time></div>
    <h3>{edition.title}</h3><p>{edition.text}</p>
    <a className="division-link" href={edition.url} target="_blank" rel="noopener noreferrer">Ver publicación en {edition.platform} <ArrowUpRight size={17} aria-hidden="true"/></a>
  </article>;
}
function SectionHeading({title,text}:{title:string;text?:string}) {
  return <div className="division-heading"><h2>{title}</h2>{text&&<p>{text}</p>}</div>;
}
function Principles({items,title="Cómo trabajamos"}:{items:readonly (readonly [string,string])[];title?:string}) {
  return <section className="division-section"><SectionHeading title={title}/><div className="division-principles">{items.map(([name,description],i)=><article key={name}><span aria-hidden="true" className="division-principle-icon">{i===0?<BookOpen/>:i===1?<Layers3/>:<Workflow/>}</span><h3>{name}</h3><p>{description}</p></article>)}</div></section>;
}
function Related({ids}:{ids:readonly string[]}) {
  return <section className="division-section division-related"><SectionHeading title="Sigue explorando ORBI"/><div>{divisions.filter(d=>ids.includes(d.id)).map(d=><a href={d.path} key={d.id} className={`division-related-link accent-${d.id}`}><span className="division-related-dot"/><div><h3>{d.title}</h3><p>{d.summary}</p></div><ArrowUpRight size={21} aria-hidden="true"/></a>)}</div></section>;
}
function SleepCollection() {
  const [activeTrack,setActiveTrack]=useState<string|null>(null);
  return <div className="sleep-catalog">
    {sleepTracks.map(track=><article key={track.id} className={`sleep-track ${track.id==="006"?"sleep-track-featured":""}`}>
      <img src={track.image} alt={track.alt} loading="lazy"/>
      <div className="sleep-track-copy">
        <p className="division-kicker">Colección {track.id} · archivo creativo</p><h3>{track.title}</h3>
        <p className="sleep-duration">{track.duration} original · muestra de 24 segundos</p>
        <button type="button" className="orbi-action secondary sleep-listen" aria-expanded={activeTrack===track.id} aria-controls={activeTrack===track.id?`sample-${track.id}`:undefined} onClick={()=>setActiveTrack(current=>current===track.id?null:track.id)}>{activeTrack===track.id?"Cerrar reproductor":"Escuchar muestra"}{activeTrack===track.id?<ChevronDown size={17} aria-hidden="true"/>:<Play size={17} aria-hidden="true"/>}</button>
        {activeTrack===track.id&&<div id={`sample-${track.id}`} className="sleep-player"><audio key={track.id} src={track.audio} controls preload="none" aria-label={`Muestra de ${track.title}`}/><p>Presiona reproducir para escuchar.</p></div>}
        <noscript><a href={track.audio} className="division-link">Abrir muestra de audio</a></noscript>
      </div>
    </article>)}
  </div>;
}
function AcademyClip() {
  const [open,setOpen]=useState(false);
  return <article className="division-clip">
    <div className="division-clip-media">
      {open?<video id="academy-preview" src="/assets/divisions/projects/academy-ep007.mp4" poster="/assets/divisions/projects/academy-ep007.webp" controls muted playsInline preload="none" aria-label="Extracto visual del video EP007, sin audio"/>:<img src="/assets/divisions/projects/academy-ep007.webp" alt="Fotograma del video de ORBI AI LAB 007 con presentador digital" loading="lazy"/>}
    </div>
    <div className="division-clip-copy">
      <p className="division-kicker">ORBI AI LAB 007 · Presentador digital</p>
      <h3>IA para explicar la IA.</h3><p>Una muestra de nuestra producción audiovisual con un gemelo digital generado por inteligencia artificial. El episodio completo propone una prueba de IA local en tres pasos.</p>
      <button className="orbi-action secondary" aria-expanded={open} aria-controls={open?"academy-preview":undefined} onClick={()=>setOpen(v=>!v)} type="button">{open?"Cerrar video":"Ver extracto visual"} {open?<ChevronDown size={17} aria-hidden="true"/>:<Play size={17} aria-hidden="true"/>}</button>
      <p className="division-clip-note">Extracto de 8 segundos sin audio. La publicación original contiene el episodio completo.</p>
      <a className="division-link" href={academyEditions[0].url} target="_blank" rel="noopener noreferrer">Ver publicación original <ArrowUpRight size={17} aria-hidden="true"/></a>
    </div>
  </article>;
}
function Benchmark() {
  return <aside className="division-benchmark" aria-label="Resultados publicados del experimento de generación local">
    <p className="division-kicker">ORBI AI LAB 006 · prueba comparativa</p>
    <h3>Generación de tokens por segundo</h3>
    <div className="division-benchmark-row"><div><span>GPU de 4 GB</span><strong>77,79</strong></div><div className="division-benchmark-track"><span style={{width:"75.65%"}}/></div></div>
    <div className="division-benchmark-row"><div><span>GPU de 6 GB</span><strong>102,82</strong></div><div className="division-benchmark-track"><span style={{width:"100%"}}/></div></div>
    <p>Promedio de tres rondas en cada equipo con el mismo modelo y adaptadores físicos desconectados. Cinco de seis respuestas no reprodujeron el código pedido. El aislamiento total de red no quedó demostrado; no es una promesa de rendimiento.</p>
    <a className="division-link" href="https://www.instagram.com/p/DhLZhsUlNLa/" target="_blank" rel="noopener noreferrer">Consultar publicación de la prueba <ArrowUpRight size={17} aria-hidden="true"/></a>
  </aside>;
}
export function DivisionPage({division}:{division:DivisionRoute}) {
  const id=division.id as DivisionId;
  const data=divisionEditorial[id];
  return <article className={`division-page accent-${id} division-page-${id}`}>
    <section className={`orbi-division-landing division-rich-hero accent-${id}`}>
      <DivisionArt division={division} className="orbi-division-hero-art"/>
      <div className="orbi-division-hero-copy">
        <p className="orbi-eyebrow"><span/> ORBI Ecosystem</p><h1>{division.title}</h1>
        <p className="division-hero-headline">{data.headline}</p><p className="orbi-lead">{data.lead}</p>
        <a href="#explorar" className="orbi-action primary">{id==="sleep"?"Escuchar la colección":id==="academy"?"Explorar publicaciones":"Explorar proyectos"} <ArrowRight size={18} aria-hidden="true"/></a>
      </div>
    </section>
    <section id="explorar" className="division-section">
      <SectionHeading title={data.sectionTitle} text={data.sectionLead}/>
      {id==="development"&&<>
        <ProjectCard project={developmentProjects[4]} featured/>
        <div className="division-project-grid">{developmentProjects.filter((_,i)=>i!==4).map(p=><ProjectCard project={p} key={p.name}/>)}</div>
        <div className="division-editorial-strip"><EditionCard edition={digitalTwin}/><EditionCard edition={socialGuide}/></div>
      </>}
      {id==="corporate"&&<>
        <ProjectCard project={corporateProjects[0]} featured/>
        <div className="division-project-grid">{corporateProjects.slice(1).map(p=><ProjectCard project={p} key={p.name}/>)}</div>
      </>}
      {id==="services"&&<>
        <ProjectCard project={serviceProjects[0]} featured/><ProjectCard project={serviceProjects[1]}/>
        <div className="division-service-lines"><SectionHeading title="Áreas que exploramos" text="Las siguientes son líneas de trabajo; la disponibilidad de instalaciones y cobertura se confirma según cada solicitud."/><div className="division-principles">{serviceLines.map(line=><article key={line.name}><span className="division-principle-icon" aria-hidden="true">{line.icon==="solar"?<Sun/>:line.icon==="water"?<Droplets/>:<Radio/>}</span><h3>{line.name}</h3><p>{line.text}</p></article>)}</div></div>
      </>}
      {id==="academy"&&<>
        <div className="division-academy-feature"><EditionCard edition={academyEditions[0]} featured/><Benchmark/></div>
        <AcademyClip/><div className="division-edition-grid">{academyEditions.slice(1).map(e=><EditionCard key={e.title} edition={e}/>)}</div>
        <div className="division-service-lines"><SectionHeading title="Creatividad y narrativa" text="ORBI Cultura Anime explora técnicas narrativas y ejercicios de creación propios, sin reproducir obras de terceros en esta web."/><div className="division-edition-grid">{creativeEditions.map(e=><EditionCard key={e.title} edition={e}/>)}</div></div>
      </>}
      {id==="sleep"&&<><SleepCollection/><aside className="division-notice"><Headphones size={23} aria-hidden="true"/><div><h3>Escucha a tu ritmo</h3><p>Los números de frecuencia son parte del nombre creativo de la colección. Estas piezas son experiencias sonoras; no sustituyen tratamiento médico ni garantizan resultados sobre el sueño.</p></div></aside></>}
    </section>
    <Principles items={data.principles} title={id==="sleep"?"Nuestra visión sonora":undefined}/>
    <section className="division-section division-cta"><div><h2>{id==="academy"?"Conecta aprendizaje y desarrollo":id==="sleep"?"Más allá de la música":id==="services"?"Cuéntanos qué necesitas evaluar":"Conversemos sobre el proyecto"}</h2><p>{id==="academy"?"Conoce los laboratorios donde nacen nuestras pruebas y experiencias.":id==="sleep"?"Descubre los otros mundos que forman parte de ORBI Ecosystem.":id==="services"?"Cada necesidad requiere antecedentes y una evaluación profesional antes de comprometer alcance o condiciones.":"Conoce nuestro enfoque y comparte una necesidad concreta, sin compromisos de disponibilidad no confirmados."}</p></div><a className="orbi-action primary" href={id==="academy"?"/divisiones/desarrollo":id==="sleep"?"/nosotros":"/contacto"}>{id==="academy"?"Ver Development":id==="sleep"?"Conocer ORBI":"Información de contacto"} <ArrowRight size={17} aria-hidden="true"/></a></section>
    <Related ids={data.related}/>
  </article>;
}

export function AboutPage() {
  return <article className="division-page about-rich-page">
    <section className="about-banner"><img src="/assets/orbitron/core.webp" alt="" loading="eager"/><div><p className="orbi-eyebrow"><span/> Rancagua, Chile · desde 2026</p><h1>Nosotros</h1><p className="about-title">Seis divisiones.<br/>Un mismo universo.</p><p className="orbi-lead">ORBI Ecosystem SpA es una empresa chilena que reúne desarrollo de software, inteligencia artificial, soluciones empresariales, aprendizaje, energía y experiencias digitales originales.</p><a className="orbi-action primary" href="#divisiones">Conoce el ecosistema <ArrowRight size={18} aria-hidden="true"/></a></div></section>
    <section className="division-section about-story"><div><p className="division-kicker">Nuestro propósito</p><h2>Tecnología con un sentido real.</h2></div><div><p>La experiencia técnica en terreno inspira nuestras preguntas: cómo ordenar información dispersa, cómo mejorar las decisiones y cómo transformar tareas reiterativas en procesos más claros. Paralelamente creamos experiencias de aprendizaje, entretenimiento y exploración audiovisual.</p><p>En ORBI trabajamos por etapas. Una idea se convierte en concepto, después en prototipo y, cuando corresponde, en una experiencia que puede revisarse y probarse. El estado de cada desarrollo se comunica en su división.</p></div></section>
    <section id="divisiones" className="division-section"><SectionHeading title="El universo ORBI" text="Seis caminos para crear, aprender, resolver y explorar."/><DivisionPortals/></section>
    <section className="division-section"><SectionHeading title="Trabajo que puedes explorar"/><div className="about-work">
      <a href="/projects/orbi-pvmetrics"><span className="division-kicker">Ingeniería</span><h3>ORBI PVMetrics IA</h3><p>Ficha técnica de la propuesta de inteligencia operacional fotovoltaica.</p><ArrowUpRight size={22} aria-hidden="true"/></a>
      <a href="/divisiones/academy"><span className="division-kicker">Aprendizaje</span><h3>ORBI AI LAB</h3><p>Resultados, limitaciones y publicaciones reales de nuestras pruebas de IA local.</p><ArrowUpRight size={22} aria-hidden="true"/></a>
      <a href="/divisiones/sleep"><span className="division-kicker">Experiencias creativas</span><h3>ORBI Sleep Frequencies</h3><p>Composiciones y paisajes audiovisuales recuperados del archivo creativo.</p><ArrowUpRight size={22} aria-hidden="true"/></a>
      <a href="/juegos"><span className="division-kicker">Entretenimiento</span><h3>Game System</h3><p>Los juegos y proyectos en desarrollo del multiverso energético.</p><ArrowUpRight size={22} aria-hidden="true"/></a>
    </div></section>
    <Principles items={[["Problemas concretos","Diseñar a partir de necesidades observables, con una solución clara."],["Evidencia antes de promesas","Distinguir pruebas, simulaciones y capacidades futuras."],["La persona decide","Mantener revisión humana y responsabilidad en las decisiones asistidas."]]}/>
    <section className="division-section division-cta"><div><h2>El próximo proyecto empieza con una idea.</h2><p>Conoce nuestras áreas de trabajo o revisa la información de contacto de ORBI Ecosystem SpA.</p></div><a href="/contacto" className="orbi-action primary">Contacto <ArrowRight size={18} aria-hidden="true"/></a></section>
  </article>;
}
