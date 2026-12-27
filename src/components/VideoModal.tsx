import { useEffect, useRef } from "react";
import { X } from "lucide-react";

// Solo reproductor local. El antiguo panel administrativo no forma parte de la web pública.
export default function VideoModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const current = dialog.current;
    if (!current) return;
    if (isOpen && !current.open) current.showModal();
    if (!isOpen && current.open) current.close();
  }, [isOpen]);
  return <dialog ref={dialog} onCancel={onClose} onClose={onClose} aria-labelledby="orbi-presentation-title" className="m-auto w-[min(90vw,900px)] rounded-2xl border border-slate-700 bg-slate-950 p-4 text-white backdrop:bg-black/80">
    <div className="mb-3 flex items-center justify-between gap-4"><h2 id="orbi-presentation-title" className="text-xl font-bold">Presentación de ORBI</h2><button autoFocus type="button" onClick={onClose} aria-label="Cerrar video" className="grid min-h-11 min-w-11 place-items-center rounded-lg hover:bg-slate-800"><X aria-hidden="true"/></button></div>
    {isOpen && <video className="w-full rounded-xl" src="/assets/videos/orbi-intro.mp4" poster="/assets/videos/orbi-intro-poster.webp" width="960" height="540" aria-label="Video de presentación de ORBI" controls playsInline preload="none" />}
  </dialog>;
}
