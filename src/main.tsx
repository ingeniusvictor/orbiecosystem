import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { normalizePath, routeEntry } from "./routeEntry";
import "./index.css";
import "./orbi-responsive-width.css";
import "./orbitron-premium.css";
import "./division-experience.css";
import "./orbi-cinema.css";
import "./showroom.css";
import "./foton-lab.css";
import "./engagement.css";

const root = document.getElementById("root");
if (!root) throw new Error("Missing root element");
const path = normalizePath(window.location.pathname);
const entry = routeEntry(path);
void (async () => {
  const load = async () => {
    if (entry === "home") return await import("./HomeApp");
    if (entry === "foton") return await import("./FotonLabApp");
    if (entry === "competition") return await import("./CompetitionApp");
    return await import("./InteriorApp");
  };
  const {default: Page} = await load();
  const app = <StrictMode><Page path={path}/></StrictMode>;
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
  if (entry !== "competition") void import("./engagement/client").then(({startEngagement})=>startEngagement(path));
})();
