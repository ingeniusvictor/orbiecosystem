import React, {useEffect, useRef, useState} from "react";
import {ArrowRight, Box, Rotate3D, X} from "lucide-react";
import {divisionScenes,type SceneId} from "../content/divisionScenes";
import {useFotonModel} from "../hooks/useFotonModel";
import {usePrefersReducedMotion} from "../hooks/usePrefersReducedMotion";

type Viewer = HTMLElement & {loaded?:boolean; jumpCameraToGoal?:()=>void};

export default function DivisionScene({id}:{id:SceneId}) {
  const scene=divisionScenes[id];
  const root=useRef<HTMLElement>(null);
  const [enabled,setEnabled]=useState(false);
  const [visible,setVisible]=useState(false);
  const [active,setActive]=useState(0);
  const [viewer,setViewer]=useState<Viewer|null>(null);
  const [loaded,setLoaded]=useState(false);
  const [failed,setFailed]=useState(false);
  const reduced=usePrefersReducedMotion();
  const model=useFotonModel(enabled&&visible);
  const chapter=scene.chapters[active];
  const source="/assets/models/divisions/"+id;
  const mounted=enabled&&visible&&model.ready&&!model.failed&&!failed;

  useEffect(()=>{
    const section=root.current;
    if(!section)return;
    if(!("IntersectionObserver" in window)){setVisible(true);return;}
    const observer=new IntersectionObserver(([e])=>setVisible(e.isIntersecting),{rootMargin:"180px"});
    observer.observe(section);
    return()=>observer.disconnect();
  },[]);
  useEffect(()=>{
    if(!viewer)return;
    const ready=()=>setLoaded(true);
    const error=()=>{setFailed(true);setLoaded(false);};
    viewer.addEventListener("load",ready);viewer.addEventListener("error",error);
    if(viewer.loaded)ready();
    const timeout=window.setTimeout(()=>{if(!viewer.loaded)error();},25000);
    return()=>{viewer.removeEventListener("load",ready);viewer.removeEventListener("error",error);window.clearTimeout(timeout);};
  },[viewer]);
  useEffect(()=>{if(!mounted)setLoaded(false);},[mounted]);
  useEffect(()=>{
    if(!enabled||!visible||reduced||!window.matchMedia("(min-width: 950px) and (pointer: fine)").matches)return;
    const section=root.current;if(!section)return;
    const items=Array.from(section.querySelectorAll<HTMLElement>("[data-scene-chapter]"));
    let frame=0;
    const update=()=>{
      frame=0;
      const bounds=section.getBoundingClientRect();
      if(bounds.bottom<140||bounds.top>innerHeight*.75)return;
      const line=innerHeight*.54;
      let closest=0, distance=Infinity;
      items.forEach((item,i)=>{const r=item.getBoundingClientRect();const d=Math.abs(r.top+r.height/2-line);if(d<distance){distance=d;closest=i;}});
      setActive(closest);
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
    window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule,{passive:true});
    return()=>{cancelAnimationFrame(frame);window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);};
  },[enabled,visible,reduced,id]);
  useEffect(()=>{if(reduced&&loaded)viewer?.jumpCameraToGoal?.();},[active,reduced,loaded,viewer]);
  function select(index:number) {
    setActive(index);
    if(enabled&&!reduced&&window.matchMedia("(min-width: 950px) and (pointer: fine)").matches) {
      root.current?.querySelector(`[data-scene-chapter="${index}"]`)?.scrollIntoView({behavior:"smooth",block:"center"});
    }
  }
  function toggle() {
    setLoaded(false);
    setFailed(false);
    setEnabled(v=>!v);
  }
  const unavailable=enabled&&(failed||model.failed);
  return <section id="escena-3d" className={`division-scene scene-${id} accent-${id}`} ref={root} aria-labelledby="scene-heading">
    <div className="scene-intro">
      <div><p className="orbi-eyebrow"><Box size={17} aria-hidden="true"/> Escena 3D conceptual</p><h2 id="scene-heading">{scene.title}</h2></div>
      <p>{scene.subtitle}</p>
    </div>
    <div className="scene-layout">
      <div className="scene-sticky">
        <figure className="scene-frame">
          <div className="scene-viewport" id="scene-viewport">
            <img className={`scene-poster ${mounted&&loaded?"scene-hidden":""}`} src={source+".webp"} alt={scene.alt} width="940" height="650" loading="lazy" decoding="async"/>
            {mounted&&React.createElement("model-viewer",{
              className:`division-model ${loaded?"model-loaded":""}`,
              ref:setViewer,
              src:source+".glb", alt:scene.alt,
              "camera-orbit":chapter.orbit,"camera-target":chapter.target,
              "camera-controls":true,"disable-zoom":true,"disable-pan":true,
              "min-camera-orbit":"auto 15deg 3.5m","max-camera-orbit":"auto 88deg 15m",
              "interaction-prompt":"none","interpolation-decay":reduced?"0":"180",
              "shadow-intensity":"0.55","shadow-softness":"0.8",
              "field-of-view":"34deg",exposure:"1.15",
              loading:"eager","touch-action":"pan-y"
            }, scene.chapters.map((point,i)=><button type="button" key={point.title} slot={`hotspot-${i}`} data-position={point.hotspot} data-normal="0m 1m 0m" className="scene-hotspot" disabled={!loaded} tabIndex={loaded?0:-1} aria-label={`Ver perspectiva: ${point.title}`} aria-pressed={active===i} onClick={()=>select(i)}><span className="scene-hotspot-dot" aria-hidden="true"/><span className="scene-hotspot-label" aria-hidden="true">{point.title}</span></button>))}
            <div className="scene-overlay">
              <span className="scene-mode"><span aria-hidden="true"/>{mounted&&loaded?"Modelo 3D activo":"Vista previa del modelo"}</span>
              {enabled&&!unavailable&&!loaded&&<span className="scene-load" role="status">Cargando escena…</span>}
            </div>
            <div className="scene-view-label" aria-live="polite">{chapter.title}</div>
          </div>
          <figcaption>{scene.notice}</figcaption>
          <div className="scene-toolbar">
            <button className="orbi-action primary" type="button" aria-pressed={enabled} aria-controls="scene-viewport" onClick={toggle}>{enabled?<X size={18} aria-hidden="true"/>:<Rotate3D size={18} aria-hidden="true"/>}{enabled?"Desactivar escena 3D":"Activar escena 3D"}</button>
            <p>{mounted&&loaded?"Arrastra para girar o selecciona una perspectiva.":"No se carga WebGL hasta que lo actives."}</p>
          </div>
          <div className="scene-mobile-picker"><label htmlFor="scene-perspective">Perspectiva</label><select id="scene-perspective" value={active} onChange={e=>select(Number(e.target.value))} aria-controls="scene-viewport">{scene.chapters.map((c,i)=><option value={i} key={c.title}>{c.title}</option>)}</select></div>
          {unavailable&&<p className="scene-error" role="status">El modelo no pudo cargar en este dispositivo. La vista previa y las perspectivas siguen disponibles.</p>}
        </figure>
      </div>
      <div className="scene-chapters" role="group" aria-label="Perspectivas de la escena">
        {scene.chapters.map((c,i)=><article key={c.title} data-scene-chapter={i} className={`scene-chapter ${i===active?"scene-chapter-active":""}`}>
          <button type="button" aria-pressed={i===active} aria-controls="scene-viewport" onClick={()=>select(i)}><span>{c.title}</span><ArrowRight size={22} aria-hidden="true"/></button>
          <p>{c.text}</p>
          {c.link&&<a className="scene-chapter-link" href={c.link.href} {...(c.link.href.startsWith("https:")?{target:"_blank",rel:"noopener noreferrer"}:{})}>{c.link.label}<ArrowRight size={16} aria-hidden="true"/></a>}
        </article>)}
      </div>
    </div>
  </section>;
}
