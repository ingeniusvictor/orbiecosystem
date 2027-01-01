import { games } from "../content/games";
export const ENDPOINT = "/api/engagement";
export const VISIT = "site:visit";
export const GAME_STATS = games.map(({slug, name, playUrl, status}) => ({slug, name, playUrl, status}));
export const viewMetric = (slug:string) => "view:" + slug;
export const playMetric = (slug:string) => "play:" + slug;
export const metricKeys = new Set([VISIT, ...GAME_STATS.flatMap(game => [
  viewMetric(game.slug), ...(game.playUrl ? [playMetric(game.slug)] : [])
])]);
export type Counts = { total: number; recent: number };
export type EngagementStats = {
  site: Counts;
  games: {slug:string; views:Counts; plays:Counts|null}[];
  asOf: string;
};
