import FotonLabApp from "./FotonLabApp";
import HomeApp from "./HomeApp";
import InteriorApp from "./InteriorApp";
import CompetitionApp from "./CompetitionApp";
import { normalizePath, routeEntry } from "./routeEntry";

// Shared SSR and client route boundaries; each page receives only its own client entry.
export default function App({path}: {path:string}) {
  const route = normalizePath(path);
  switch (routeEntry(route)) {
    case "home": return <HomeApp path={route}/>;
    case "foton": return <FotonLabApp path={route}/>;
    case "competition": return <CompetitionApp path={route}/>;
    default: return <InteriorApp path={route}/>;
  }
}
