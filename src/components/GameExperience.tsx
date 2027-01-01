import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, Play, X } from "lucide-react";
import { gamePath, type Game } from "../content/games";
import { gameThumb } from "./DivisionVisual";

export function GameWorldSelector({games}:{games:readonly Game[]}) {
  const [selected,setSelected]=useState(()=>Math.max(0,games.findIndex(g=>g.slug==="orbi-nexus-chess")));
  const game=games[selected];
  const media=game.gallery.find(m=>/play3|worlds|gameplay\.webp|builder|chess-v040-duel/.test(m.src))??game.gallery[0];
  return <div className={`world-explorer game-accent-${game.accent}`}>
    <div className="world-selector" role="group" aria-label="Seleccionar mundo">
      {games.map((g,i)=><button key={g.slug} className={`world-select game-accent-${g.accent}`} type="button" aria-pressed={selected===i} aria-controls="world-selection" onClick={()=>setSelected(i)}><img src={gameThumb(g.image,360)} alt="" loading="lazy"/><span><strong>{g.name.replace("ORBI ","")}</strong><small>{g.status}</small></span></button>)}
    </div>
    <div id="world-selection" className="world-stage">
      <figure className="world-preview"><img key={media.src} src={media.src} alt={media.alt} loading="lazy" decoding="async"/><figcaption>{media.caption} · captura real</figcaption></figure>
      <div className="world-copy" aria-live="polite" aria-atomic="true">
        <p className="game-genre">{game.genre}</p>
        <h3>{game.name}</h3>
        <p className="world-tagline">{game.tagline}</p>
        <p>{game.summary}</p><span className="game-state"><span aria-hidden="true"/>{game.status}</span>
        <div className="experience-actions">
          <a href={gamePath(game)} className="orbi-action primary">Conocer el juego <ArrowRight size={17} aria-hidden="true"/></a>
          {game.playUrl&&<a href={game.playUrl} className="orbi-action secondary">Jugar beta <Play size={16} aria-hidden="true"/></a>}
        </div>
      </div>
    </div>
    <div className="world-all-links" aria-label="Fichas de juegos">{games.map(g=><a key={g.slug} href={gamePath(g)}>{g.name}<ArrowUpRight size={15} aria-hidden="true"/></a>)}</div>
  </div>;
}

export function GameGallery({game}:{game:Game}) {
  const dialog=useRef<HTMLDialogElement>(null);
  const returnFocus=useRef<HTMLAnchorElement|null>(null);
  const [index,setIndex]=useState(0);
  const media=game.gallery[index];
  const count=game.gallery.length;
  const prev=()=>setIndex(i=>(i+count-1)%count);
  const next=()=>setIndex(i=>(i+1)%count);
  useEffect(()=>{
    const d=dialog.current;
    if(!d)return;
    const key=(e:KeyboardEvent)=>{if(!d.open)return;if(e.key==="ArrowLeft"){e.preventDefault();setIndex(i=>(i+count-1)%count);}if(e.key==="ArrowRight"){e.preventDefault();setIndex(i=>(i+1)%count);}};
    d.addEventListener("keydown",key);
    return ()=>d.removeEventListener("keydown",key);
  },[count]);
  return <>
    <div className="game-gallery">{game.gallery.map((m,i)=><figure key={m.src}><a href={m.src} target="_blank" rel="noopener noreferrer" aria-label={`Abrir imagen: ${m.alt}`} onClick={e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!dialog.current?.showModal)return;e.preventDefault();returnFocus.current=e.currentTarget;setIndex(i);dialog.current.showModal();}}><img src={m.src} alt={m.alt} loading="lazy"/><span className="game-gallery-expand"><Expand size={21} aria-hidden="true"/></span></a><figcaption>{m.caption}</figcaption></figure>)}</div>
    <dialog className="game-media-dialog" ref={dialog} aria-labelledby="gallery-title" onClose={()=>returnFocus.current?.focus()}>
      <header><h2 id="gallery-title">Galería de {game.name}</h2><button type="button" className="game-media-button" onClick={()=>dialog.current?.close()} aria-label="Cerrar galería"><X aria-hidden="true"/></button></header>
      <figure><img src={media.src} alt={media.alt} loading="lazy"/><figcaption aria-live="polite">{media.caption} · {index+1} de {count}</figcaption></figure>
      <div className="game-media-controls"><button className="orbi-action secondary" type="button" onClick={prev}><ArrowLeft size={18} aria-hidden="true"/> Anterior</button><button className="orbi-action secondary" type="button" onClick={next}>Siguiente <ArrowRight size={18} aria-hidden="true"/></button></div>
    </dialog>
  </>;
}
