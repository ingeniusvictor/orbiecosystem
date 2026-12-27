import { useState } from "react";
import CorporateShell from "./components/CorporateShell";
import HeroSection from "./components/HeroSection";
import SeasonOneEcosystem from "./components/SeasonOneEcosystem";
import FotonPrimeSection from "./components/FotonPrimeSection";
import VideoModal from "./components/VideoModal";
import { FeaturedGames, ProductShowcase, Principles } from "./components/HomeShowcase";

export default function HomeApp({path}: {path:string}) {
  const [videoOpen, setVideoOpen] = useState(false);
  return <CorporateShell path={path} overlay={<VideoModal isOpen={videoOpen} onClose={() => setVideoOpen(false)}/>}>
    <HeroSection onPlayVideo={() => setVideoOpen(true)}/>
    <SeasonOneEcosystem/>
    <FeaturedGames/>
    <ProductShowcase/>
    <Principles/>
    <FotonPrimeSection/>
  </CorporateShell>;
}
