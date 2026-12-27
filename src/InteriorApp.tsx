import CorporateShell from "./components/CorporateShell";
import SitePages from "./components/SitePages";
import FotonCompanion from "./components/FotonCompanion";
import { divisions, getRoute } from "./content/routes";

export default function InteriorApp({path}: {path:string}) {
  const route = getRoute(path).path;
  const division=divisions.find(d=>d.path===route);
  return <CorporateShell path={route} overlay={division?<FotonCompanion division={division}/>:undefined}><SitePages path={route}/></CorporateShell>;
}
