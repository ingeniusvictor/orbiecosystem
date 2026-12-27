import { useState } from "react";
import { Play } from "lucide-react";
import { cinemaScreenings } from "../content/cinema";
import PublicVideoModal from "./PublicVideoModal";

export function ScreeningStrip({division}:{division:keyof typeof cinemaScreenings}) {
  const [clip,setClip]=useState<string|null>(null);
  return <section className="division-section cinema-screenings" id="presentaciones">
    <div className="division-heading"><h2>ORBI en pantalla.</h2><p>Presentaciones originales de nuestros proyectos. Los fotogramas son material audiovisual de presentación, no capturas verificadas de una instalación operativa.</p></div>
    <div className="cinema-filmstrip">
      {cinemaScreenings[division].map(film=><article key={film.id} className="cinema-film">
        <button className="cinema-film-button" type="button" onClick={()=>setClip(film.id)} aria-label={`Reproducir presentación de ${film.title}`}>
          <img src={film.poster} alt="" loading="lazy" decoding="async"/><span aria-hidden="true"><Play size={22} fill="currentColor"/></span>
        </button>
        <div><h3>{film.title}</h3><p>{film.description}</p></div>
      </article>)}
    </div>
    {clip&&<PublicVideoModal id={clip} onClose={()=>setClip(null)}/>}
  </section>;
}
