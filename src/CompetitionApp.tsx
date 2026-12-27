import ClimateRecoveryLanding from "./components/ClimateRecoveryLanding";
import OrbiPVMetricsPage from "./components/projects/OrbiPVMetricsPage";
import { PVMETRICS_PATH } from "./content/site";

export default function CompetitionApp({path}: {path:string}) {
  return path === PVMETRICS_PATH ? <OrbiPVMetricsPage/> : <ClimateRecoveryLanding locale={path.endsWith("/en") ? "en" : "es"}/>;
}
