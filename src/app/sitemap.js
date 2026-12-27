import { INITIAL_JOBS, KKC_STAYS } from "../data/kkcData";

export const dynamic = "force-static";

export default function sitemap() {
  const base = "https://thisiskkc.com";
  const now = new Date();

  const staticRoutes = [
    { url: `${base}/`, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${base}/trip`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/districts`, lastModified: now, changeFrequency: "weekly", priority: 0.92 },
    { url: `${base}/cafes`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: `${base}/stays`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: `${base}/kkc-airport`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/jobs`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/events`, lastModified: now, changeFrequency: "daily", priority: 0.85 },
    { url: `${base}/zones`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/news`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/cookies`, lastModified: now, changeFrequency: "monthly", priority: 0.5 }
  ];

  const stayRoutes = KKC_STAYS.map((s) => ({
    url: `${base}/stays/${s.id}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9
  }));

  const jobRoutes = INITIAL_JOBS.map((j) => ({
    url: `${base}/jobs/${j.id}`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.85
  }));

  return [...staticRoutes, ...stayRoutes, ...jobRoutes];
}
