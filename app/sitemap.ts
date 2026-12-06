import type { MetadataRoute } from "next";
import { GPUS_DATA } from "@/data/gpus";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://gta6specs.online";
  const lastUpdated = "2026-12-06";

  // Static Pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: lastUpdated,
      changeFrequency: "daily",
      priority: 1.0,
    },
  ];

  // Dynamic GPU Benchmark Pages (All 30+ GPUs)
  const gpuPages: MetadataRoute.Sitemap = GPUS_DATA.map((gpu) => ({
    url: `${baseUrl}/can-i-run/${gpu.slug}`,
    lastModified: lastUpdated,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticPages, ...gpuPages];
}