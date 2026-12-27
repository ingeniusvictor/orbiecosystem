import { useEffect, useRef } from "react";
import { ArrowRight, Play, ChevronDown } from "lucide-react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
export default function HeroSection({onNavigate,onPlayVideo}:{onNavigate:(id:string)=>void;onPlayVideo?:(id:string)=>void}) {
  const root=useRef<HTMLElement>(null);
  const reduced=usePrefersReducedMotion();
  useEffect(()=>{
    if(reduced||!window.matchMedia("(pointer:fine)").matches)return;
    const element=root.current;if(!element)return;
    let frame=0;
    const move=(event:PointerEvent)=>{const r=element.getBoundingClientRect();cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{element.style.setProperty("--px",((event.clientX-r.left)/r.width-.5)*22+"px");element.style.setProperty("--py",((event.clientY-r.top)/r.height-.5)*22+"px");});};
    const leave=()=>{element.style.setProperty("--px","0px");element.style.setProperty("--py","0px");};
    element.addEventListener("pointermove",move);element.addEventListener("pointerleave",leave);
    return()=>{cancelAnimationFrame(frame);element.removeEventListener("pointermove",move);element.removeEventListener("pointerleave",leave);};
  },[reduced]);
  return <section id="hero" ref={root} className="season-hero">
    <div className="season-hero-art" aria-hidden="true"><picture><source media="(max-width:640px)" srcSet="/assets/orbitron/core-mobile.webp"/><img src="/assets/orbitron/core.webp" alt="" fetchPriority="high" width="1600" height="900"/></picture></div>
    <div className="orbi-wrap season-hero-content">
      <p className="season-eyebrow"><span/> ORBI Ecosystem SpA · Chile</p>
      <h1>Tecnología que transforma. <em>Mundos que conectan.</em></h1>
      <p className="season-lead">Inteligencia artificial, software, energía, educación, experiencias sonoras y videojuegos. Seis divisiones conectadas por una visión: convertir ideas en soluciones reales.</p>
      <div className="season-actions"><a href="#divisiones" className="orbi-action primary">Explorar el ecosistema <ArrowRight size={19}/></a><button type="button" className="orbi-action secondary" onClick={()=>onPlayVideo?.("eco-general")}><Play size={17}/> Ver presentación</button></div>
      <div className="cinema-hero-links"><a className="season-scroll" href="#en-accion">Ver proyectos en acción <ChevronDown size={18} aria-hidden="true"/></a><a className="season-scroll" href="#foton-orbit">Descubre a FOTON <ChevronDown size={18} aria-hidden="true"/></a></div>
    </div>
    <span className="season-hero-credit">Universo ORBI · representación conceptual</span>
  </section>;
}
