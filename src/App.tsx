import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import SeasonOneEcosystem from "./components/SeasonOneEcosystem";
import FotonPrimeSection from "./components/FotonPrimeSection";
import Footer from "./components/Footer";
import VideoModal from "./components/VideoModal";
import SitePages, { GameCards } from "./components/SitePages";
import ClimateRecoveryLanding from "./components/ClimateRecoveryLanding";
import OrbiPVMetricsPage from "./components/projects/OrbiPVMetricsPage";
import { normalizePath } from "./content/routes";
import { PVMETRICS_PATH } from "./content/site";
import { games } from "./content/games";

export default function App({ path }: { path: string }) {
  const route = normalizePath(path);
  const [videoOpen, setVideoOpen] = useState(false);
  if (route === "/climate-recovery" || route === "/climate-recovery/en") {
    return <ClimateRecoveryLanding locale={route.endsWith("/en") ? "en" : "es"} />;
  }
  if (route === PVMETRICS_PATH) return <OrbiPVMetricsPage />;
  return <div id="orbi-root-canvas" className="min-h-screen bg-[#050816] text-slate-100 antialiased">
    <Header path={route} />
    <main id="main-content">
      {route === "/" ? <>
        <HeroSection onPlayVideo={() => setVideoOpen(true)} />
        <SeasonOneEcosystem />
        <section className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 md:py-24">
          <h2 className="font-space text-4xl font-bold tracking-tight">El universo en movimiento</h2>
          <p className="mt-3 mb-9 max-w-3xl text-lg text-slate-300">Tres experiencias del universo ORBI.</p>
          <GameCards selected={games.slice(0,3)}/>
          <a href="/juegos" className="orbitron-secondary-action mt-7">Todos los juegos <ArrowRight className="size-4" aria-hidden="true"/></a>
        </section>
        <section className="border-y border-white/10 bg-slate-900/40 py-14"><div className="mx-auto max-w-4xl px-5 sm:px-8">
          <h2 className="font-space text-3xl font-bold">Tecnología aplicada a la energía</h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">Conoce ORBI PVMetrics IA y la propuesta Climate Recovery Edition para identificar pérdidas fotovoltaicas recuperables y priorizar el mantenimiento.</p>
          <a className="orbitron-secondary-action mt-6" href={PVMETRICS_PATH}>Conocer PVMetrics IA <ArrowRight className="size-4" aria-hidden="true"/></a>
        </div></section>
        <FotonPrimeSection />
        <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8"><h2 className="text-3xl font-bold">Tecnología con propósito</h2><p className="mt-4 text-lg leading-8 text-slate-300">Nacemos de problemas reales. Aplicamos inteligencia artificial con control humano y creamos soluciones y experiencias con identidad propia.</p><a className="orbitron-secondary-action mt-6" href="/nosotros">Conoce ORBI Ecosystem <ArrowRight className="size-4" aria-hidden="true"/></a></section>
      </> : <SitePages path={route}/>}
    </main>
    <Footer />
    {route === "/" && <VideoModal isOpen={videoOpen} onClose={() => setVideoOpen(false)} />}
  </div>;
}
