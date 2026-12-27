import { useEffect, useState } from "react";
import CorporateShell from "./components/CorporateShell";
import HeroSection from "./components/HeroSection";
import SeasonOneEcosystem from "./components/SeasonOneEcosystem";
import OrbiDivisionPresentations from "./components/OrbiDivisionPresentations";
import OrbiVideoSection from "./components/OrbiVideoSection";
import AtAGlance from "./components/AtAGlance";
import Differentiators from "./components/Differentiators";
import OrbiBuildCapabilities from "./components/OrbiBuildCapabilities";
import FotonPrimeSection from "./components/FotonPrimeSection";
import ProductGrid from "./components/ProductGrid";
import Roadmap from "./components/Roadmap";
import FinalCTA from "./components/FinalCTA";
import FotonCompanion from "./components/FotonCompanion";
import PublicVideoModal from "./components/PublicVideoModal";
import CinematicShowcase from "./components/CinematicShowcase";
import OrbitStory from "./components/OrbitStory";
import { DivisionPortals } from "./components/DivisionVisual";
import { ProductShowcase } from "./components/HomeShowcase";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";

export default function HomeApp({path="/"}:{path?:string}) {
  const [video,setVideo]=useState<string|null>(null);
  const reduced=usePrefersReducedMotion();
  const navigate=(id:string)=>{const el=document.getElementById(id);if(!el)return;let parent=el.parentElement;while(parent){if(parent instanceof HTMLDetailsElement)parent.open=true;parent=parent.parentElement;}requestAnimationFrame(()=>el.scrollIntoView({behavior:reduced?"instant":"smooth",block:"start"}));};
  useEffect(()=>{
    const reveal=(hash:string)=>{if(!hash)return;const el=document.getElementById(hash.slice(1));let parent=el?.parentElement;while(parent){if(parent instanceof HTMLDetailsElement)parent.open=true;parent=parent.parentElement;}};
    const handleClick=(ev:MouseEvent)=>{const anchor=(ev.target as Element).closest?.("a[href^='#']");if(anchor)reveal(anchor.getAttribute("href")||"");};
    const locationChange=()=>reveal(window.location.hash);
    locationChange();document.addEventListener("click",handleClick);window.addEventListener("hashchange",locationChange);
    return()=>{document.removeEventListener("click",handleClick);window.removeEventListener("hashchange",locationChange);};
  },[]);
  const play=(id:string)=>setVideo(id);
  return <CorporateShell path={path} overlay={<><FotonCompanion onNavigate={navigate} onPlayVideo={play}/>{video&&<PublicVideoModal id={video} onClose={()=>setVideo(null)}/>}</>}>
    <div className="season-premium">
      <HeroSection onNavigate={navigate} onPlayVideo={play}/>
      <section id="divisiones" className="orbi-section"><div className="orbi-wrap"><div className="orbi-section-head"><h2>Seis divisiones. <em>Un universo.</em></h2><p>Entra a cada división para conocer sus proyectos, publicaciones y experiencias.</p></div><DivisionPortals/></div></section>
      <CinematicShowcase onPlay={play}/>
      <OrbitStory onNavigate={navigate}/>
      <ProductShowcase/>
      <FotonPrimeSection onPlayVideo={play}/>
      <section className="orbi-wrap season-library">
        <div className="orbi-section-head"><h2>Más allá <em>de la superficie.</em></h2><p>Explora la arquitectura original de Season One, sus dossiers y la evolución del ecosistema.</p></div>
        <details className="season-library-item"><summary>Mapa del ecosistema y sus conexiones</summary><SeasonOneEcosystem onNavigate={navigate} onPlayVideo={play}/></details>
        <details className="season-library-item"><summary>Ocho dossiers visuales de Season One</summary><OrbiDivisionPresentations/></details>
        <details className="season-library-item"><summary>Presentaciones y publicaciones en video</summary><OrbiVideoSection/></details>
        <details className="season-library-item"><summary>Visión, principios y capacidades de ORBI</summary><AtAGlance/><Differentiators/><OrbiBuildCapabilities/></details>
        <details className="season-library-item"><summary>Catálogo técnico y conceptos en desarrollo</summary><ProductGrid initialDivisionFilter="all" onResetDivisionFilter={()=>{}}/></details>
        <details className="season-library-item"><summary>Roadmap y líneas futuras</summary><Roadmap/></details>
      </section>
      <FinalCTA onNavigate={navigate}/>
    </div>
  </CorporateShell>;
}
