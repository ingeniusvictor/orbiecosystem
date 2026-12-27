import { useEffect, useRef } from "react";
import { ArrowRight, Play, ChevronDown } from "lucide-react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
export default function HeroSection({onNavigate,onPlayVideo}:{onNavigate:(id:string)=>void;onPlayVideo?:(id:string)=>void}) {
  const root=useRef<HTMLElement>(null);
  const reduced=usePrefersReducedMotion();
  useEffect(()=>{
    const element=root.current;if(!element||reduced||!window.matchMedia("(prefers-reduced-motion: no-preference)").matches)return;
    const pointer=window.matchMedia("(min-width: 900px) and (pointer:fine)");
    let frame=0, x=0, y=0, visible=true;
    const paint=()=>{frame=0;if(!visible)return;const r=element.getBoundingClientRect();
      const progress=Math.max(0,Math.min(1,(90-r.top)/Math.max(1,r.height)));
      element.style.setProperty("--hero-progress",String(progress));
      element.style.setProperty("--hero-zoom",String(1.04+progress*.14));
      element.style.setProperty("--hero-drift",progress*68+"px");
      element.style.setProperty("--hero-turn",progress*23+"deg");
      element.style.setProperty("--px",x+"px");element.style.setProperty("--py",y+"px");
    };
    const schedule=()=>{if(visible&&!frame)frame=requestAnimationFrame(paint);};
    const move=(event:PointerEvent)=>{if(!pointer.matches)return;const r=element.getBoundingClientRect();x=((event.clientX-r.left)/r.width-.5)*22;y=((event.clientY-r.top)/r.height-.5)*16;schedule();};
    const leave=()=>{x=0;y=0;schedule();};
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule();});
    observer.observe(element);window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule,{passive:true});
    element.addEventListener("pointermove",move,{passive:true});element.addEventListener("pointerleave",leave);schedule();
    return()=>{observer.disconnect();cancelAnimationFrame(frame);window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);element.removeEventListener("pointermove",move);element.removeEventListener("pointerleave",leave);for(const v of ["--hero-progress","--hero-zoom","--hero-drift","--hero-turn","--px","--py"])element.style.removeProperty(v);};
  },[reduced]);
  return <section id="hero" ref={root} className="season-hero">
    <div className="season-hero-art" aria-hidden="true"><picture><source media="(max-width:640px)" srcSet="/assets/orbitron/core-mobile.webp"/><img src="/assets/orbitron/core.webp" alt="" fetchPriority="high" width="1600" height="900"/></picture></div>
    <div className="hero-orbital-field" aria-hidden="true"><i/><i/><i/><span/></div>
    <div className="orbi-wrap season-hero-content">
      <p className="season-eyebrow"><span/> ORBI Ecosystem SpA · Chile</p>
      <h1>Tecnología que transforma. <em>Mundos que conectan.</em></h1>
      <p className="season-lead">Inteligencia artificial, software, energía, educación, experiencias sonoras y videojuegos. Seis divisiones conectadas por una visión: convertir ideas en soluciones reales.</p>
      <div className="season-actions"><a href="#divisiones" className="orbi-action primary">Explorar el ecosistema <ArrowRight size={19}/></a><button type="button" className="orbi-action secondary" onClick={()=>onPlayVideo?.("eco-general")}><Play size={17}/> Ver presentación</button></div>
      <div className="cinema-hero-links"><a className="season-scroll" href="#en-accion">Ver proyectos en acción <ChevronDown size={18} aria-hidden="true"/></a><a className="season-scroll hero-foton-link" href="#foton-orbit"><img src="/assets/models/foton-poster.webp" alt="" width="44" height="44"/> Descubre a FOTON <ChevronDown size={18} aria-hidden="true"/></a></div>
    </div>
    <div className="hero-flight-line" aria-hidden="true"><i/><i/><i/><i/><i/><i/></div>
    <span className="season-hero-credit">Universo ORBI · representación conceptual</span>
  </section>;
}
