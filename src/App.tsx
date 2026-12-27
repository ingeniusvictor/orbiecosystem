import { useState } from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import SeasonOneEcosystem from "./components/SeasonOneEcosystem";
import FotonPrimeSection from "./components/FotonPrimeSection";
import Footer from "./components/Footer";
import VideoModal from "./components/VideoModal";
import SitePages from "./components/SitePages";
import { FeaturedGames, ProductShowcase, Principles } from "./components/HomeShowcase";
import ClimateRecoveryLanding from "./components/ClimateRecoveryLanding";
import OrbiPVMetricsPage from "./components/projects/OrbiPVMetricsPage";
import { getRoute } from "./content/routes";
import { PVMETRICS_PATH } from "./content/site";

export default function App({ path }: { path: string }) {
  const route = getRoute(path).path;
  const [videoOpen, setVideoOpen] = useState(false);
  if (route === "/climate-recovery" || route === "/climate-recovery/en") {
    return <ClimateRecoveryLanding locale={route.endsWith("/en") ? "en" : "es"} />;
  }
  if (route === PVMETRICS_PATH) return <OrbiPVMetricsPage />;
  return <div id="orbi-root-canvas" className="orbi-premium min-h-screen bg-[#050816] text-slate-100 antialiased">
    <Header path={route} />
    <main id="main-content">
      {route === "/" ? <>
        <HeroSection onPlayVideo={() => setVideoOpen(true)} />
        <SeasonOneEcosystem />
        <FeaturedGames/>
        <ProductShowcase/>
        <Principles/>
        <FotonPrimeSection/>
      </> : <SitePages path={route}/>}
    </main>
    <Footer path={route} />
    {route === "/" && <VideoModal isOpen={videoOpen} onClose={() => setVideoOpen(false)} />}
  </div>;
}
