import { PVMETRICS_PATH } from "./content/site";
export const normalizePath = (path: string) => (path.replace(/\/+$/, "") || "/").toLowerCase();
export const routeEntry = (path: string) => {
  const route = normalizePath(path);
  return route === "/" ? "home" : route === "/foton-lab" ? "foton" : route === PVMETRICS_PATH || route === "/climate-recovery" || route === "/climate-recovery/en" ? "competition" : "interior";
};
