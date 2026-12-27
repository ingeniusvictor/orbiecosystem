import { ArrowLeft } from "lucide-react";
import { divisions, getRoute } from "../content/routes";
import { games, gamePath } from "../content/games";
import { GameCatalog, GameDetail } from "./GamePages";
import { AboutPage, DivisionPage } from "./DivisionPages";
import ShowroomPage from "./ShowroomPage";
import { ContactPage, PrivacyPage, TermsPage, NotFoundPage } from "./InstitutionalPages";

export default function SitePages({ path }: { path: string }) {
  const route = getRoute(path);
  const division = divisions.find(item => item.path === route.path);
  const game = games.find(item => gamePath(item) === route.path);
  return <div className="orbi-wrap orbi-inner-page">
    <a href={game ? "/juegos" : "/"} className="orbi-breadcrumb"><ArrowLeft className="size-4" aria-hidden="true" />{game ? "Todos los juegos" : "Inicio"}</a>
    {game ? <GameDetail game={game}/> : route.path === "/juegos" ? <GameCatalog/> : division ? <DivisionPage division={division}/> : route.path === "/showroom" ? <ShowroomPage/> : route.path === "/nosotros" ? <AboutPage/> : route.path === "/contacto" ? <ContactPage/> : route.path === "/privacidad" ? <PrivacyPage/> : route.path === "/terminos" ? <TermsPage/> : <NotFoundPage/>}
  </div>;
}
