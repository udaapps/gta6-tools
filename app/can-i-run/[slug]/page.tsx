import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { GPUS_DATA } from "@/data/gpus";
import {
  Cpu,
  Monitor,
  HardDrive,
  ShoppingCart,
  ArrowLeft,
  CheckCircle2,
  Gauge,
  Sparkles,
  Layers,
  HelpCircle,
} from "lucide-react";

const SITE_URL = "https://gta6specs.online";
const AMAZON_TAG = "udara1982-20";

export async function generateStaticParams() {
  return GPUS_DATA.map((gpu) => ({
    slug: gpu.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const gpu = GPUS_DATA.find((g) => g.slug === slug);
  if (!gpu) return {};

  const title = `Can ${gpu.name} Run GTA 6? (${gpu.fps1080p} FPS & VRAM Test)`;
  const description = `Can the ${gpu.name} (${gpu.vram}) run GTA 6? View projected 1080p (${gpu.fps1080p} FPS), 1440p (${gpu.fps1440p} FPS) & 4K benchmarks with ${gpu.upscaler}, VRAM limits & best settings.`;
  const url = `${SITE_URL}/can-i-run/${gpu.slug}`;

  return {
    title,
    description,
    keywords: [
      `can ${gpu.name.toLowerCase()} run gta 6`,
      `${gpu.name.toLowerCase()} gta 6 fps`,
      `${gpu.name.toLowerCase()} gta vi benchmark`,
      `gta 6 ${gpu.name.toLowerCase()} 1080p 1440p`,
      `gta 6 ${gpu.vram.toLowerCase()} vram test`,
      `best settings for gta 6 on ${gpu.name.toLowerCase()}`,
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      locale: "en_US",
      alternateLocale: ["en_GB"],
      url,
      title,
      description,
      siteName: "GTA 6 PC Specs & FPS Calculator",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${gpu.name} GTA 6 FPS Benchmark & VRAM Analysis`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png"],
    },
  };
}

export default async function GpuBenchmarkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const gpu = GPUS_DATA.find((g) => g.slug === slug);

  if (!gpu) {
    notFound();
  }

  const native1080p = Math.max(18, Math.round(gpu.fps1080p * 0.76));
  const native1440p = Math.max(14, Math.round(gpu.fps1440p * 0.74));
  const native4k = Math.max(9, Math.round(gpu.fps4k * 0.7));
  const frameGen1080p = Math.round(gpu.fps1080p * 1.32);
  const frameGen1440p = Math.round(gpu.fps1440p * 1.35);
  const frameGen4k = Math.round(gpu.fps4k * 1.32);

  const sameTierGpus = GPUS_DATA.filter(
    (g) => g.slug !== gpu.slug && g.tier === gpu.tier
  );
  const otherGpus = GPUS_DATA.filter(
    (g) => g.slug !== gpu.slug && g.tier !== gpu.tier
  ).slice(0, 10);

  const faqs = [
    {
      question: `Can the ${gpu.name} run GTA 6 at 60 FPS?`,
      answer: `${gpu.verdict} At 1080p resolution, the ${gpu.name} is projected to hit approximately ${native1080p} FPS natively and ~${gpu.fps1080p} FPS with ${gpu.upscaler} Quality mode enabled.`,
    },
    {
      question: `Is ${gpu.vram} VRAM enough for GTA VI on ${gpu.name}?`,
      answer: gpu.vramAnalysis,
    },
    {
      question: `What are the best GTA 6 graphics settings for ${gpu.name}?`,
      answer: `For consistent frame pacing in Vice City, use the ${gpu.recommendedPreset} preset with ${gpu.upscaler} enabled, keep ray-traced reflections balanced, and install the game on a PCIe 4.0 M.2 NVMe SSD.`,
    },
    {
      question: `What is the best CPU to pair with ${gpu.name} for GTA 6?`,
      answer: `To avoid CPU bottlenecks in dense Leonida traffic and NPC crowd simulations, pair the ${gpu.name} with at least an ${gpu.pairedCpu} and 16GB to 32GB of dual-channel RAM.`,
    },
    {
      question: `How does ${gpu.name} compare to PS5 Pro (30 FPS) in GTA 6?`,
      answer: `While consoles focus on a 30 FPS fidelity baseline due to heavy CPU simulation, the ${gpu.name} paired with an ${gpu.pairedCpu} is projected to deliver ~${gpu.fps1080p} FPS at 1080p and ~${gpu.fps1440p} FPS at 1440p on PC.`,
    },
  ];

  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "GTA 6 FPS Calculator",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: `${gpu.name} Benchmark`,
            item: `${SITE_URL}/can-i-run/${gpu.slug}`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  const getPlayabilityBadge = (fps: number) => {
    if (fps >= 60) {
      return (
        <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-bold">
          Smooth 60+ FPS
        </span>
      );
    }
    if (fps >= 40) {
      return (
        <span className="px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 font-bold">
          Playable (40–59 FPS)
        </span>
      );
    }
    if (fps >= 30) {
      return (
        <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-400 font-bold">
          Console-Grade (~30 FPS)
        </span>
      );
    }
    return (
      <span className="px-2 py-0.5 rounded bg-rose-500/15 text-rose-400 font-bold">
        Not Recommended
      </span>
    );
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white py-10 px-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
      />

      <div className="max-w-4xl mx-auto">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center justify-between flex-wrap gap-2 mb-6"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-pink-400 transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Interactive GTA 6 Spec Calculator
          </Link>
          <div className="text-xs text-slate-500">
            <Link href="/" className="hover:text-slate-300">
              Home
            </Link>
            <span className="mx-1.5">/</span>
            <span className="text-slate-300">{gpu.name}</span>
          </div>
        </nav>

        {/* Hero Summary Card */}
        <section className="bg-gradient-to-br from-slate-900 via-slate-900 to-purple-950/50 border border-pink-500/30 rounded-2xl p-6 md:p-8 shadow-2xl">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-pink-500/20 text-pink-400 border border-pink-500/40">
              {gpu.brand} • {gpu.tier} Tier
            </span>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
              {gpu.vram} VRAM • {gpu.arch}
            </span>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
              RAGE 9 Projected Benchmark
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
            Can the <span className="text-cyan-400">{gpu.name}</span> Run GTA 6?
          </h1>
          <p className="mt-4 text-slate-300 text-base md:text-lg leading-relaxed">
            {gpu.verdict}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-5 text-center">
              <div className="text-xs uppercase font-bold text-slate-400">1080p (FHD)</div>
              <div className="text-4xl font-black text-emerald-400 mt-1">
                ~{gpu.fps1080p} FPS
              </div>
              <div className="text-xs text-slate-400 mt-1">
                Native: ~{native1080p} FPS | {gpu.upscaler}
              </div>
            </div>
            <div className="bg-slate-950/90 border border-cyan-500/30 rounded-xl p-5 text-center">
              <div className="text-xs uppercase font-bold text-slate-400">1440p (QHD)</div>
              <div className="text-4xl font-black text-cyan-400 mt-1">
                ~{gpu.fps1440p} FPS
              </div>
              <div className="text-xs text-slate-400 mt-1">
                Native: ~{native1440p} FPS | Sweet Spot
              </div>
            </div>
            <div className="bg-slate-950/90 border border-pink-500/30 rounded-xl p-5 text-center">
              <div className="text-xs uppercase font-bold text-slate-400">4K (UHD)</div>
              <div className="text-4xl font-black text-pink-400 mt-1">
                ~{gpu.fps4k} FPS
              </div>
              <div className="text-xs text-slate-400 mt-1">
                Native: ~{native4k} FPS | Heavy RT Load
              </div>
            </div>
          </div>
        </section>

        {/* Resolution & Upscaling Breakdown Table */}
        <section className="mt-8 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto">
          <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-cyan-400" /> {gpu.name} GTA 6 Resolution &amp; Upscaling Breakdown
          </h2>
          <p className="text-xs text-slate-400 mb-4">
            Projected RAGE 9 frame rates comparing Native rendering, {gpu.upscaler} Quality Mode, and AI Frame Generation:
          </p>
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase text-[11px]">
                <th className="py-3 px-3">Resolution</th>
                <th className="py-3 px-3">Native Raster</th>
                <th className="py-3 px-3">{gpu.upscaler} Quality</th>
                <th className="py-3 px-3">+ Frame Gen</th>
                <th className="py-3 px-3">Playability</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 text-slate-300">
              <tr>
                <td className="py-3 px-3 font-bold text-white">1080p (Full HD)</td>
                <td className="py-3 px-3">~{native1080p} FPS</td>
                <td className="py-3 px-3 font-bold text-emerald-400">~{gpu.fps1080p} FPS</td>
                <td className="py-3 px-3 text-cyan-300 font-semibold">~{frameGen1080p} FPS</td>
                <td className="py-3 px-3">{getPlayabilityBadge(gpu.fps1080p)}</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-bold text-white">1440p (Quad HD)</td>
                <td className="py-3 px-3">~{native1440p} FPS</td>
                <td className="py-3 px-3 font-bold text-cyan-400">~{gpu.fps1440p} FPS</td>
                <td className="py-3 px-3 text-cyan-300 font-semibold">~{frameGen1440p} FPS</td>
                <td className="py-3 px-3">{getPlayabilityBadge(gpu.fps1440p)}</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-bold text-white">4K (Ultra HD)</td>
                <td className="py-3 px-3">~{native4k} FPS</td>
                <td className="py-3 px-3 font-bold text-pink-400">~{gpu.fps4k} FPS</td>
                <td className="py-3 px-3 text-cyan-300 font-semibold">~{frameGen4k} FPS</td>
                <td className="py-3 px-3">{getPlayabilityBadge(gpu.fps4k)}</td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* VRAM Analysis & Recommended Settings */}
        <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
            <h2 className="text-lg font-bold text-white flex items-center gap-2 mb-3">
              <Layers className="w-5 h-5 text-pink-400" /> {gpu.vram} VRAM Bottleneck Analysis
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              {gpu.vramAnalysis}
            </p>
            <div className="mt-4 pt-4 border-t border-slate-800 flex items-center gap-2 text-xs text-emerald-400 font-semibold">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Architecture: {gpu.arch} • Upscaler: {gpu.upscaler}</span>
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
            <h2 className="text-lg font-bold text-white flex items-center gap-2 mb-3">
              <Gauge className="w-5 h-5 text-cyan-400" /> Best GTA 6 Settings &amp; Pairing
            </h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Monitor className="w-4 h-4 text-pink-400 mt-0.5 shrink-0" />
                <span>
                  <strong className="text-white">Recommended Preset:</strong> {gpu.recommendedPreset} with {gpu.upscaler} enabled.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Cpu className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                <span>
                  <strong className="text-white">Ideal CPU Pairing:</strong> {gpu.pairedCpu} (prevents Vice City crowd stutter).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <HardDrive className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <span>
                  <strong className="text-white">Storage &amp; RAM:</strong> 212GB+ PCIe 4.0 NVMe SSD &amp; 16GB–32GB Dual-Channel RAM.
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* Compliant Amazon Affiliate Upgrade Recommendations */}
        <section className="mt-8 bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-2">
            Recommended Upgrades for {gpu.name} Owners
          </h2>
          <p className="text-xs text-slate-400 mb-5">
            Eliminate VRAM, CPU, or storage bottlenecks ahead of the GTA VI PC release:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <a
              href={`https://www.amazon.com/s?k=${encodeURIComponent(gpu.name)}&tag=${AMAZON_TAG}`}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="flex flex-col justify-between p-4 rounded-xl bg-slate-950 hover:bg-slate-900 border border-cyan-500/30 transition"
            >
              <div>
                <div className="font-bold text-white text-sm">{gpu.name}</div>
                <div className="text-xs text-cyan-400 mt-1">Check current Amazon price &amp; availability</div>
              </div>
              <span className="mt-4 px-3 py-2 bg-cyan-600 text-xs font-bold rounded-lg inline-flex items-center justify-center gap-1.5">
                <ShoppingCart className="w-3.5 h-3.5" /> Check GPU Price
              </span>
            </a>

            <a
              href={`https://www.amazon.com/s?k=${encodeURIComponent(gpu.pairedCpu)}&tag=${AMAZON_TAG}`}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="flex flex-col justify-between p-4 rounded-xl bg-slate-950 hover:bg-slate-900 border border-purple-500/30 transition"
            >
              <div>
                <div className="font-bold text-white text-sm">{gpu.pairedCpu}</div>
                <div className="text-xs text-purple-400 mt-1">Matched CPU for smooth RAGE 9 crowd AI</div>
              </div>
              <span className="mt-4 px-3 py-2 bg-purple-600 text-xs font-bold rounded-lg inline-flex items-center justify-center gap-1.5">
                <ShoppingCart className="w-3.5 h-3.5" /> View CPU Deals
              </span>
            </a>

            <a
              href={`https://www.amazon.com/s?k=2TB+PCIe+Gen4+NVMe+SSD&tag=${AMAZON_TAG}`}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="flex flex-col justify-between p-4 rounded-xl bg-slate-950 hover:bg-slate-900 border border-emerald-500/30 transition"
            >
              <div>
                <div className="font-bold text-white text-sm">2TB Gen4 NVMe SSD</div>
                <div className="text-xs text-emerald-400 mt-1">Fast asset streaming for 212GB+ install</div>
              </div>
              <span className="mt-4 px-3 py-2 bg-emerald-600 text-xs font-bold rounded-lg inline-flex items-center justify-center gap-1.5">
                <ShoppingCart className="w-3.5 h-3.5" /> NVMe SSD Deals
              </span>
            </a>
          </div>
        </section>

        {/* Visible FAQ Section (Synced 1:1 with JSON-LD Schema) */}
        <section className="mt-8 bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-5">
            <HelpCircle className="w-5 h-5 text-cyan-400" /> {gpu.name} GTA 6 FAQ
          </h2>
          <div className="space-y-4 text-sm">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-950 border border-slate-800"
              >
                <h3 className="font-bold text-white">
                  {idx + 1}. {faq.question}
                </h3>
                <p className="text-slate-400 mt-1.5 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Same-Tier GPUs (Internal SEO Linking) */}
        {sameTierGpus.length > 0 && (
          <section className="mt-8 bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
            <h2 className="text-lg font-bold text-white mb-4">
              Compare Similar {gpu.tier}-Tier GPUs in GTA 6
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {sameTierGpus.map((item) => (
                <Link
                  key={item.slug}
                  href={`/can-i-run/${item.slug}`}
                  className="bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/50 rounded-xl p-3 text-center transition"
                >
                  <div className="text-xs font-bold text-slate-200 truncate">
                    {item.name.replace("NVIDIA GeForce ", "").replace("AMD Radeon ", "")}
                  </div>
                  <div className="text-[11px] text-emerald-400 mt-1 font-semibold">
                    1080p: ~{item.fps1080p} FPS
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Other Popular GPUs */}
        {otherGpus.length > 0 && (
          <section className="mt-8 bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
            <h2 className="text-lg font-bold text-white mb-4">
              Explore Other GTA 6 GPU Benchmarks
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {otherGpus.map((item) => (
                <Link
                  key={item.slug}
                  href={`/can-i-run/${item.slug}`}
                  className="bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-pink-500/50 rounded-xl p-3 text-center transition"
                >
                  <div className="text-xs font-bold text-slate-200 truncate">
                    {item.name.replace("NVIDIA GeForce ", "").replace("AMD Radeon ", "")}
                  </div>
                  <div className="text-[11px] text-pink-400 mt-1 font-semibold">
                    1080p: ~{item.fps1080p} FPS
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}