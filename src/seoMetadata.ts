import type { ClimateLocale } from "./content/competition";

import { SITE_URL as siteUrl, SITE_NAME, PVMETRICS_PATH, canonicalUrlFor } from "./content/site";
import { getRoute, routes } from "./content/routes";
import { games, gamePath } from "./content/games";
import { channels } from "./content/contact";
const siteName = SITE_NAME;
const socialImageStatus = "SOCIAL IMAGE READY FOR REVIEW";

export type SeoRouteMetadata = {
  lang: string;
  title: string;
  description: string;
  canonical: string;
  openGraph: {
    title: string;
    description: string;
    type: "website";
    url: string;
    siteName: string;
    image?: string;
  };
  twitter: {
    card: "summary_large_image";
    title: string;
    description: string;
    image?: string;
  };
  alternates?: readonly { hreflang: string; href: string }[];
  structuredData: readonly Record<string, unknown>[];
  socialImageStatus: typeof socialImageStatus;
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteName,
  url: `${siteUrl}/`,
  foundingDate: "2026",
  sameAs: Object.values(channels).map(channel=>channel.href),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Rancagua",
    addressCountry: "CL",
  },
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "ORBI Ecosystem",
  url: `${siteUrl}/`,
  publisher: {
    "@type": "Organization",
    name: siteName,
    url: `${siteUrl}/`,
  },
};

const PVMetricsSoftwareApplication = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "ORBI PVMetrics IA",
  applicationCategory: "Renewable energy operational intelligence",
  description:
    "Explainable operational intelligence proposal for identifying recoverable photovoltaic losses, prioritizing maintenance and verifying recovered clean energy.",
  publisher: {
    "@type": "Organization",
    name: siteName,
    url: `${siteUrl}/`,
  },
};

function createSocialMetadata({
  title,
  description,
  url, image,
}: {
  title: string;
  description: string;
  url: string;
  image?: string;
}) {
  image ??= siteUrl + "/assets/orbitron/social-orbi.jpg";
  return {
    openGraph: {
      title,
      description,
      type: "website" as const,
      url,
      siteName,
      ...(image ? { image } : {}),
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      ...(image ? { image } : {}),
    },
  };
}

const climateDescription =
  "Explainable AI for identifying recoverable photovoltaic losses, prioritizing maintenance and verifying recovered clean energy.";

const routeMetadata = {
  home: {
    lang: "es",
    title: siteName,
    description:
      "ORBI Ecosystem SpA desarrolla software, inteligencia artificial y experiencias digitales desde Rancagua, Chile.",
    canonical: `${siteUrl}/`,
    ...createSocialMetadata({
      title: siteName,
      description:
        "ORBI Ecosystem SpA desarrolla software, inteligencia artificial y experiencias digitales desde Rancagua, Chile.",
      url: `${siteUrl}/`,
    }),
    structuredData: [organization, website],
    socialImageStatus,
  },
  climateRecovery: {
    es: {
      lang: "es",
      title: "ORBI PVMetrics IA | Inteligencia para la recuperación climática",
      description: "IA explicable para identificar pérdidas fotovoltaicas recuperables, priorizar el mantenimiento y verificar la energía limpia recuperada.",
      canonical: canonicalUrlFor("/climate-recovery"),
      ...createSocialMetadata({
        title: "ORBI PVMetrics IA | Inteligencia para la recuperación climática",
        description: "IA explicable para identificar pérdidas fotovoltaicas recuperables, priorizar el mantenimiento y verificar la energía limpia recuperada.",
        url: canonicalUrlFor("/climate-recovery"),
      }),
      alternates: [
        { hreflang: "es", href: canonicalUrlFor("/climate-recovery") },
        { hreflang: "en", href: canonicalUrlFor("/climate-recovery/en") },
        { hreflang: "x-default", href: canonicalUrlFor("/climate-recovery") },
      ],
      structuredData: [PVMetricsSoftwareApplication],
      socialImageStatus,
    },
    en: {
      lang: "en",
      title: "ORBI PVMetrics IA | Climate Recovery Intelligence",
      description: climateDescription,
      canonical: canonicalUrlFor("/climate-recovery/en"),
      ...createSocialMetadata({
        title: "ORBI PVMetrics IA | Climate Recovery Intelligence",
        description: climateDescription,
        url: canonicalUrlFor("/climate-recovery/en"),
      }),
      alternates: [
        { hreflang: "es", href: canonicalUrlFor("/climate-recovery") },
        { hreflang: "en", href: canonicalUrlFor("/climate-recovery/en") },
        { hreflang: "x-default", href: canonicalUrlFor("/climate-recovery") },
      ],
      structuredData: [PVMetricsSoftwareApplication],
      socialImageStatus,
    },
  },
  PVMetrics: {
    lang: "es",
    title: "ORBI PVMetrics IA | Technical Product Profile",
    description:
      "Ficha tecnica publica de ORBI PVMetrics IA para evaluacion tecnica, limites de IA y relacion con Climate Recovery Edition.",
    canonical: canonicalUrlFor(PVMETRICS_PATH),
    ...createSocialMetadata({
      title: "ORBI PVMetrics IA | Technical Product Profile",
      description:
        "Ficha tecnica publica de ORBI PVMetrics IA para evaluacion tecnica, limites de IA y relacion con Climate Recovery Edition.",
      url: canonicalUrlFor(PVMETRICS_PATH),
    }),
    structuredData: [
      {
        ...PVMetricsSoftwareApplication,
        description:
          "Public technical product profile for ORBI PVMetrics IA, AI boundaries and its relationship with Climate Recovery Edition.",
      },
    ],
    socialImageStatus,
  },
} as const satisfies {
  home: SeoRouteMetadata;
  climateRecovery: Record<ClimateLocale, SeoRouteMetadata>;
  PVMetrics: SeoRouteMetadata;
};

export function getSeoRouteMetadata(route: "home" | "PVMetrics"): SeoRouteMetadata;
export function getSeoRouteMetadata(route: "climateRecovery", locale: ClimateLocale): SeoRouteMetadata;
export function getSeoRouteMetadata(route: "home" | "climateRecovery" | "PVMetrics", locale: ClimateLocale = "es") {
  if (route === "climateRecovery") {
    return routeMetadata.climateRecovery[locale];
  }

  return routeMetadata[route];
}

export function getPathMetadata(path: string): SeoRouteMetadata {
  const route = getRoute(path);
  if (route.path === "/") return getSeoRouteMetadata("home");
  if (route.path === "/climate-recovery") return getSeoRouteMetadata("climateRecovery", "es");
  if (route.path === "/climate-recovery/en") return getSeoRouteMetadata("climateRecovery", "en");
  if (route.path === PVMETRICS_PATH) return getSeoRouteMetadata("PVMetrics");
  const url = canonicalUrlFor(route.path);
  const title = route.title + " | " + siteName;
  const game = games.find(item => gamePath(item) === route.path);
  const structuredData: Record<string, unknown>[] = [{
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      {"@type": "ListItem", position: 1, name: "Inicio", item: siteUrl + "/"},
      ...(game ? [{"@type": "ListItem", position: 2, name: "Game System", item: canonicalUrlFor("/juegos")}] : []),
      {"@type": "ListItem", position: game ? 3 : 2, name: route.title, item: url},
    ],
  }];
  if (game) structuredData.push({
    "@context": "https://schema.org", "@type": "VideoGame", name: game.name,
    description: game.description.join(" "), genre: game.genre, url,
    image: siteUrl + game.image, publisher: {"@type": "Organization", name: siteName},
    ...(game.platforms.length ? { gamePlatform: game.platforms } : {}),
  });
  return {lang:"es", title, description: route.description, canonical: url,
    ...createSocialMetadata({title, description: route.description, url, ...(game ? { image: siteUrl + game.socialImage } : route.path === "/juegos" ? { image: siteUrl + "/assets/games/social/game-system.jpg" } : {})}),
    structuredData, socialImageStatus};
}
export const seoPublicRoutes = routes.filter(route => route.index !== false).map(route => canonicalUrlFor(route.path));
export const seoSocialImageStatus = socialImageStatus;
