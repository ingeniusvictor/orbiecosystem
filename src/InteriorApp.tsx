import CorporateShell from "./components/CorporateShell";
import SitePages from "./components/SitePages";
import { getRoute } from "./content/routes";

export default function InteriorApp({path}: {path:string}) {
  const route = getRoute(path).path;
  return <CorporateShell path={route}><SitePages path={route}/></CorporateShell>;
}
