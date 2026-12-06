"use client";

import React, { useState, useEffect } from "react";
import {
  Cpu,
  Monitor,
  HardDrive,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ShoppingCart,
  Flame,
  Clock,
  Disc,
  HelpCircle,
  Zap,
  Laptop,
  Sparkles,
  Layers,
} from "lucide-react";
import Link from "next/link";
import { GPUS_DATA } from "@/data/gpus";

// Update this ISO date anytime if you want to switch the timer to an updated launch/PC window (US EST)
const TARGET_LAUNCH_ISO = "2026-11-19T00:00:00-05:00";

const GPUS = [
  { name: "Select your GPU...", score: 0 },
  { name: "Steam Deck OLED / ROG Ally X / Legion Go (Handheld APU)", score: 22 },
  { name: "NVIDIA GTX 1650 / 1060 / RTX 3050 Laptop (4GB-6GB)", score: 28 },
  { name: "NVIDIA RTX 2060 / RTX 4050 Laptop / RX 6600 (6GB-8GB)", score: 52 },
  { name: "NVIDIA RTX 3060 (12GB) / RTX 4060 (Desktop/Laptop) / RX 7600 XT", score: 74 },
  { name: "NVIDIA RTX 3070 / RTX 4060 Ti (16GB) / RX 7700 XT", score: 84 },
  { name: "NVIDIA RTX 4070 Super / RTX 5070 / RX 7800 XT (12GB-16GB)", score: 94 },
  { name: "NVIDIA RTX 4080 Super / RTX 5080 / RX 7900 XTX", score: 98 },
  { name: "NVIDIA RTX 4090 / RTX 5090 (24GB-32GB Flagship)", score: 100 },
];

const CPUS = [
  { name: "Select your CPU...", score: 0 },
  { name: "Intel Core i3 / Old Quad-Core / Handheld Zen 2-4 APU", score: 25 },
  { name: "Intel Core i5 (10th/11th) / Ryzen 5 3600 / 5500 (6-Core)", score: 58 },
  { name: "Intel Core i5 (12th/13th) / Ryzen 5 5600X / 7600X", score: 80 },
  { name: "Intel Core i7 (13th/14th) / Ryzen 7 7700X / 5800X3D (8-Core)", score: 94 },
  { name: "AMD Ryzen 7 7800X3D / 9800X3D / Intel Core i9-14900K", score: 100 },
];

const RAMS = [
  { name: "8 GB RAM (Critical Stutter Bottleneck)", score: 25 },
  { name: "16 GB DDR4 / DDR5 RAM (Minimum Floor)", score: 75 },
  { name: "32 GB or 64 GB DDR5 RAM (Recommended Sweet Spot)", score: 100 },
];

const STORAGES = [
  { name: "NVMe M.2 SSD (Gen 4 / Gen 5 DirectStorage) - 212GB+ Free", type: "NVME", penalty: 1 },
  { name: 'SATA SSD (Standard 2.5" SSD)', type: "SATA", penalty: 0.92 },
  { name: "Mechanical Hard Drive (HDD) - Unsupported", type: "HDD", penalty: 0.55 },
];

export default function GTA6ToolsHub() {
  const AMAZON_TAG = "udara1982-20";

  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });
  const [isLaunched, setIsLaunched] = useState(false);

  const [gpu, setGpu] = useState(0);
  const [cpu, setCpu] = useState(0);
  const [ram, setRam] = useState(75);
  const [storage, setStorage] = useState("NVME");
  const [resolution, setResolution] = useState("1080p");
  const [upscaling, setUpscaling] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [result, setResult] = useState<null | {
    status: "PASS" | "MINIMUM" | "FAIL";
    fps: number;
    nativeFps: number;
    message: string;
    bottleneck: string;
  }>(null);

  useEffect(() => {
    setMounted(true);
    const targetDate = new Date(TARGET_LAUNCH_ISO).getTime();

    const updateTimer = () => {
      const now = Date.now();
      const difference = targetDate - now;
      if (difference <= 0) {
        setIsLaunched(true);
        setTimeLeft({ days: 0, hours: 0, mins: 0, secs: 0 });
      } else {
        setIsLaunched(false);
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          mins: Math.floor((difference / 1000 / 60) % 60),
          secs: Math.floor((difference / 1000) % 60),
        });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  const calculateSpecs = () => {
    if (gpu === 0 || cpu === 0) {
      setErrorMsg("Please select both your Graphics Card (GPU) and Processor (CPU) first.");
      setResult(null);
      return;
    }

    setErrorMsg("");

    const resMultiplier = resolution === "1080p" ? 1 : resolution === "1440p" ? 0.78 : 0.52;
    const storageObj = STORAGES.find((s) => s.type === storage) || STORAGES[0];
    const rawScore = (gpu * 0.55 + cpu * 0.3 + ram * 0.15) * resMultiplier * storageObj.penalty;

    const nativeFps = Math.max(12, Math.round((rawScore / 100) * 82));
    const upscaledFps = Math.round(nativeFps * 1.35);
    const finalFps = upscaling ? upscaledFps : nativeFps;

    let bottleneck = "None (Balanced Build)";
    if (storage === "HDD") {
      bottleneck = "HDD Storage (212GB+ NVMe SSD Required for RAGE 9 DirectStorage)";
    } else if (gpu < 74) {
      bottleneck = "GPU VRAM & Ray-Tracing Cores (12GB+ VRAM Recommended)";
    } else if (cpu < 75) {
      bottleneck = "CPU Thread Bottleneck (8-Core/16-Thread Recommended for Vice City Crowds)";
    } else if (ram < 75) {
      bottleneck = "System RAM (16GB Minimum / 32GB DDR5 Ideal)";
    }

    if (rawScore >= 70 && storage !== "HDD") {
      setResult({
        status: "PASS",
        fps: finalFps,
        nativeFps,
        message: "Your PC is Vice City Ready! Smooth High/Ultra gameplay projected above console targets.",
        bottleneck,
      });
    } else if (rawScore >= 45 && storage !== "HDD") {
      setResult({
        status: "MINIMUM",
        fps: finalFps,
        nativeFps,
        message: "Meets Console-Grade Minimums. Enable DLSS/FSR Balanced Mode & Medium Textures.",
        bottleneck,
      });
    } else {
      setResult({
        status: "FAIL",
        fps: finalFps,
        nativeFps,
        message:
          storage === "HDD"
            ? "CRITICAL: GTA VI cannot stream Leonida assets reliably from a Hard Drive (HDD). Upgrade to an NVMe SSD."
            : "Your hardware will struggle heavily with GTA VI's RAGE 9 Ray-Traced Engine.",
        bottleneck,
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-pink-500 selection:text-white">
      {/* Hero & PC Port / Launch Tracker */}
      <header className="relative overflow-hidden border-b border-pink-500/30 bg-gradient-to-b from-purple-950/60 via-slate-950 to-slate-950 py-14 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-pink-500/20 text-pink-400 border border-pink-500/40 mb-4">
            <Flame className="w-3.5 h-3.5" /> RAGE 9 Engine Estimator • PC Port Window: 2027
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-pink-500 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            CAN YOUR PC RUN GTA VI?
          </h1>
          <p className="mt-4 text-slate-300 max-w-2xl mx-auto text-base md:text-lg">
            Test your Desktop, Gaming Laptop, or Handheld against GTA 6&apos;s projected RAGE 9 requirements. Estimate 1080p/1440p/4K FPS with DLSS 4 &amp; FSR 3.5, and check VRAM bottlenecks.
          </p>

          {/* Status / Countdown Box (CLS-safe) */}
          <div className="mt-8 inline-flex flex-wrap justify-center items-center gap-4 bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-4 md:px-8 min-h-[76px] shadow-[0_0_30px_rgba(6,182,212,0.15)]">
            <div className="flex items-center gap-2 text-cyan-400 text-sm font-medium pr-2 border-r border-slate-800">
              <Clock className="w-4 h-4" />
              {mounted && !isLaunched ? "Launch Countdown (EST):" : "GTA VI PC Port Tracker:"}
            </div>
            {!mounted || isLaunched ? (
              <div className="text-sm md:text-lg font-black text-emerald-400 px-3">
                CONSOLE ERA ACTIVE • PC PORT WINDOW TRACKED FOR 2027
              </div>
            ) : (
              [
                { label: "DAYS", val: timeLeft.days },
                { label: "HOURS", val: timeLeft.hours },
                { label: "MINS", val: timeLeft.mins },
                { label: "SECS", val: timeLeft.secs },
              ].map((item, i) => (
                <div key={i} className="text-center px-3">
                  <div className="text-2xl md:text-3xl font-black text-white">{item.val}</div>
                  <div className="text-[10px] tracking-widest text-pink-400 font-bold">{item.label}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </header>

      {/* Main Tool Container */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-cyan-400">
            <Monitor className="w-6 h-6 text-pink-500" /> GTA 6 System Requirements &amp; DLSS/FSR FPS Calculator
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* GPU Select */}
            <div>
              <label
                htmlFor="gpu-select"
                className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-1.5"
              >
                <Monitor className="w-4 h-4 text-pink-400" /> Graphics Card (Desktop, Laptop or Handheld)
              </label>
              <select
                id="gpu-select"
                value={gpu}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-500"
                onChange={(e) => {
                  setGpu(Number(e.target.value));
                  setErrorMsg("");
                }}
              >
                {GPUS.map((g, idx) => (
                  <option key={idx} value={g.score}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>

            {/* CPU Select */}
            <div>
              <label
                htmlFor="cpu-select"
                className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-1.5"
              >
                <Cpu className="w-4 h-4 text-cyan-400" /> Processor (CPU - RAGE 9 Traffic &amp; AI Threads)
              </label>
              <select
                id="cpu-select"
                value={cpu}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500"
                onChange={(e) => {
                  setCpu(Number(e.target.value));
                  setErrorMsg("");
                }}
              >
                {CPUS.map((c, idx) => (
                  <option key={idx} value={c.score}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* RAM Select */}
            <div>
              <label
                htmlFor="ram-select"
                className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-1.5"
              >
                <HardDrive className="w-4 h-4 text-purple-400" /> System Memory (RAM)
              </label>
              <select
                id="ram-select"
                value={ram}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500"
                onChange={(e) => setRam(Number(e.target.value))}
              >
                {RAMS.map((r, idx) => (
                  <option key={idx} value={r.score}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Storage Drive Select */}
            <div>
              <label
                htmlFor="storage-select"
                className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-1.5"
              >
                <Disc className="w-4 h-4 text-emerald-400" /> Storage Drive (Est. 212 GB DirectStorage)
              </label>
              <select
                id="storage-select"
                value={storage}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500"
                onChange={(e) => setStorage(e.target.value)}
              >
                {STORAGES.map((s, idx) => (
                  <option key={idx} value={s.type}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Target Resolution */}
            <div>
              <span className="block text-sm font-medium text-slate-300 mb-2">Target Resolution</span>
              <div className="grid grid-cols-3 gap-2">
                {["1080p", "1440p", "4K"].map((res) => (
                  <button
                    key={res}
                    type="button"
                    onClick={() => setResolution(res)}
                    className={`py-3 rounded-xl font-bold text-sm border transition ${
                      resolution === res
                        ? "bg-pink-600 border-pink-400 text-white"
                        : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                    }`}
                  >
                    {res}
                  </button>
                ))}
              </div>
            </div>

            {/* DLSS 4 / FSR 3.5 Upscaling & Frame Gen Toggle */}
            <div>
              <span className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-cyan-400" /> AI Upscaling (DLSS 4 / FSR 3.5 + Frame Gen)
              </span>
              <button
                type="button"
                onClick={() => setUpscaling(!upscaling)}
                className={`w-full py-3 px-4 rounded-xl font-bold text-sm border transition flex items-center justify-between ${
                  upscaling
                    ? "bg-cyan-950/60 border-cyan-400 text-cyan-300"
                    : "bg-slate-950 border-slate-800 text-slate-400"
                }`}
              >
                <span>{upscaling ? "ENABLED (+35% FPS Boost)" : "DISABLED (Native Resolution Only)"}</span>
                <span
                  className={`px-2 py-0.5 text-xs rounded ${
                    upscaling ? "bg-cyan-500 text-slate-950 font-black" : "bg-slate-800 text-slate-400"
                  }`}
                >
                  {upscaling ? "ON" : "OFF"}
                </span>
              </button>
            </div>
          </div>

          {errorMsg && (
            <p className="mt-4 text-sm text-amber-400 bg-amber-950/40 border border-amber-500/30 rounded-xl px-4 py-2.5">
              {errorMsg}
            </p>
          )}

          <button
            type="button"
            onClick={calculateSpecs}
            className="mt-8 w-full py-4 rounded-xl font-extrabold text-lg bg-gradient-to-r from-pink-600 via-purple-600 to-cyan-600 hover:opacity-95 transition shadow-[0_0_25px_rgba(236,72,153,0.4)] cursor-pointer"
          >
            CALCULATE MY GTA 6 FPS &amp; BOTTLENECK
          </button>

          {/* Results & Compliant 4-Way Affiliate Box */}
          {result && (
            <div className="mt-8 p-6 rounded-2xl bg-slate-950 border border-slate-800">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  {result.status === "PASS" && <CheckCircle2 className="w-10 h-10 text-emerald-400 shrink-0" />}
                  {result.status === "MINIMUM" && <AlertTriangle className="w-10 h-10 text-amber-400 shrink-0" />}
                  {result.status === "FAIL" && <XCircle className="w-10 h-10 text-rose-500 shrink-0" />}
                  <div>
                    <h3 className="text-xl font-bold">{result.message}</h3>
                    <p className="text-sm text-slate-400 mt-1">
                      Primary Bottleneck: <span className="text-pink-400 font-semibold">{result.bottleneck}</span>
                    </p>
                  </div>
                </div>
                <div className="bg-slate-900 px-5 py-3 rounded-xl border border-cyan-500/40 text-center shrink-0">
                  <div className="text-3xl font-black text-cyan-400">~{result.fps} FPS</div>
                  <div className="text-xs text-slate-400">
                    {upscaling ? `${resolution} with DLSS/FSR (Native: ~${result.nativeFps} FPS)` : `${resolution} Native`}
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Recommended Hardware Upgrades for GTA VI (Amazon US/UK Deals):
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                  <a
                    href={`https://www.amazon.com/s?k=2TB+NVMe+SSD+Gen4+PS5+PC&tag=${AMAZON_TAG}`}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="flex flex-col justify-between p-3.5 rounded-xl bg-slate-900 hover:bg-slate-800/90 border border-emerald-500/30 transition"
                  >
                    <div>
                      <div className="font-bold text-white text-xs">2TB Gen4 NVMe SSD</div>
                      <div className="text-[11px] text-emerald-400 mt-0.5">212GB+ DirectStorage Ready</div>
                    </div>
                    <span className="mt-3 px-2.5 py-1.5 bg-emerald-600 text-[11px] font-bold rounded-lg inline-flex items-center justify-center gap-1">
                      <ShoppingCart className="w-3 h-3" /> SSD Deals
                    </span>
                  </a>

                  <a
                    href={`https://www.amazon.com/s?k=NVIDIA+RTX+4070+Super+GPU&tag=${AMAZON_TAG}`}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="flex flex-col justify-between p-3.5 rounded-xl bg-slate-900 hover:bg-slate-800/90 border border-cyan-500/30 transition"
                  >
                    <div>
                      <div className="font-bold text-white text-xs">RTX 4070 Super / 5070</div>
                      <div className="text-[11px] text-cyan-400 mt-0.5">1440p 60+ FPS Sweet Spot</div>
                    </div>
                    <span className="mt-3 px-2.5 py-1.5 bg-cyan-600 text-[11px] font-bold rounded-lg inline-flex items-center justify-center gap-1">
                      <ShoppingCart className="w-3 h-3" /> GPU Price
                    </span>
                  </a>

                  <a
                    href={`https://www.amazon.com/s?k=RTX+4060+RTX+4070+Gaming+Laptop+16GB+RAM&tag=${AMAZON_TAG}`}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="flex flex-col justify-between p-3.5 rounded-xl bg-slate-900 hover:bg-slate-800/90 border border-purple-500/30 transition"
                  >
                    <div>
                      <div className="font-bold text-white text-xs">RTX 4060/4070 Laptop</div>
                      <div className="text-[11px] text-purple-400 mt-0.5">Best Portable GTA 6 Rig</div>
                    </div>
                    <span className="mt-3 px-2.5 py-1.5 bg-purple-600 text-[11px] font-bold rounded-lg inline-flex items-center justify-center gap-1">
                      <ShoppingCart className="w-3 h-3" /> Laptop Deals
                    </span>
                  </a>

                  <a
                    href={`https://www.amazon.com/s?k=PlayStation+5+Pro+Console&tag=${AMAZON_TAG}`}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="flex flex-col justify-between p-3.5 rounded-xl bg-slate-900 hover:bg-slate-800/90 border border-pink-500/30 transition"
                  >
                    <div>
                      <div className="font-bold text-white text-xs">PlayStation 5 Pro</div>
                      <div className="text-[11px] text-pink-400 mt-0.5">Play Console with 4K PSSR</div>
                    </div>
                    <span className="mt-3 px-2.5 py-1.5 bg-pink-600 text-[11px] font-bold rounded-lg inline-flex items-center justify-center gap-1">
                      <ShoppingCart className="w-3 h-3" /> Check PS5 Pro
                    </span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* SEO SECTION 1: VRAM Ladder */}
        <section className="mt-12 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8">
          <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
            <Layers className="w-5 h-5 text-cyan-400" /> GTA 6 VRAM Requirements Ladder: Is 8GB VRAM Enough?
          </h2>
          <p className="text-sm text-slate-400 mb-6">
            RAGE 9 relies heavily on ray-traced global illumination and dense Vice City texture streaming. Here is how much GPU VRAM is projected to avoid texture pop-in and stuttering:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-slate-950 border border-rose-500/30">
              <div className="text-xs font-bold uppercase text-rose-400">6 GB VRAM</div>
              <div className="text-base font-extrabold text-white mt-1">GTX 1660S / RTX 2060</div>
              <p className="text-xs text-slate-400 mt-2">
                <strong>Entry Floor:</strong> Locked to 1080p Low Textures. Ray tracing must be set to minimum to prevent VRAM overflow stutter.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-amber-500/30">
              <div className="text-xs font-bold uppercase text-amber-400">8 GB VRAM</div>
              <div className="text-base font-extrabold text-white mt-1">RTX 4060 / RX 6600</div>
              <p className="text-xs text-slate-400 mt-2">
                <strong>1080p Medium-High:</strong> Most popular Steam tier. Runs 50–60 FPS at 1080p with DLSS Quality, but VRAM limits 1440p Ultra textures.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-cyan-500/30">
              <div className="text-xs font-bold uppercase text-cyan-400">12 GB VRAM (Sweet Spot)</div>
              <div className="text-base font-extrabold text-white mt-1">RTX 3060 12GB / 4070S</div>
              <p className="text-xs text-slate-400 mt-2">
                <strong>1440p High + Ray Tracing:</strong> Ideal buffer for High/Ultra Leonida textures without frame-time spikes.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/30">
              <div className="text-xs font-bold uppercase text-emerald-400">16 GB+ VRAM</div>
              <div className="text-base font-extrabold text-white mt-1">RTX 4080S / 5080 / 7900XT</div>
              <p className="text-xs text-slate-400 mt-2">
                <strong>4K Ultra Overdrive:</strong> Full ray-traced reflections, maximum crowd density, and zero VRAM bottlenecks.
              </p>
            </div>
          </div>
        </section>

        {/* SEO SECTION 2: Gaming Laptops & Handhelds Compatibility */}
        <section className="mt-12 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8">
          <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
            <Laptop className="w-5 h-5 text-purple-400" /> Can Gaming Laptops, Steam Deck &amp; ROG Ally X Run GTA 6?
          </h2>
          <p className="text-sm text-slate-400 mb-6">
            Mobile GPUs operate at lower wattage (TGP) than desktop cards. Check how portable setups are projected to handle Vice City:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-purple-400">
                  <th className="py-3 px-4">Laptop / Handheld Device</th>
                  <th className="py-3 px-4">VRAM / RAM</th>
                  <th className="py-3 px-4">Predicted Settings &amp; Resolution</th>
                  <th className="py-3 px-4">Estimated FPS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                <tr>
                  <td className="py-3 px-4 font-semibold text-white">Steam Deck LCD / OLED</td>
                  <td className="py-3 px-4">16 GB Shared</td>
                  <td className="py-3 px-4">720p Low (FSR Ultra Performance)</td>
                  <td className="py-3 px-4 text-rose-400 font-bold">20–26 FPS (CPU Bound)</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-white">ASUS ROG Ally X / Legion Go</td>
                  <td className="py-3 px-4">24 GB / 16 GB Shared</td>
                  <td className="py-3 px-4">900p Low-Medium (FSR 3.5 + AFMF)</td>
                  <td className="py-3 px-4 text-amber-400 font-bold">30–40 FPS</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-cyan-400">RTX 4060 Gaming Laptop (105W+)</td>
                  <td className="py-3 px-4">8 GB GDDR6 + 16GB RAM</td>
                  <td className="py-3 px-4">1080p Medium-High (DLSS + Frame Gen)</td>
                  <td className="py-3 px-4 text-emerald-400 font-bold">55–68 FPS</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-emerald-400">RTX 4080 / 4090 Gaming Laptop</td>
                  <td className="py-3 px-4">12–16 GB GDDR6 + 32GB</td>
                  <td className="py-3 px-4">1440p High / Ultra (DLSS Quality)</td>
                  <td className="py-3 px-4 text-emerald-400 font-bold">75–95+ FPS</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* PS5 Pro vs PC Comparison Table */}
        <section className="mt-12 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8">
          <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
            <Zap className="w-5 h-5 text-pink-500" /> GTA 6 Performance Modes: PS5 Pro (30 FPS Target) vs. Gaming PC
          </h2>
          <p className="text-sm text-slate-400 mb-6">
            Due to heavy RAGE 9 CPU crowd density and ray-traced global illumination, consoles focus on a 30 FPS fidelity baseline while gaming PCs scale beyond 60+ FPS:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-cyan-400">
                  <th className="py-3 px-4">Platform / Tier</th>
                  <th className="py-3 px-4">Projected FPS</th>
                  <th className="py-3 px-4">Resolution &amp; Upscaling</th>
                  <th className="py-3 px-4">Est. Install Size &amp; Storage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                <tr>
                  <td className="py-3 px-4 font-semibold text-white">PS5 / Xbox Series X</td>
                  <td className="py-3 px-4 text-amber-400 font-bold">30 FPS Locked</td>
                  <td className="py-3 px-4">1440p Dynamic (FSR)</td>
                  <td className="py-3 px-4">~212 GB NVMe SSD</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-pink-400">PlayStation 5 Pro</td>
                  <td className="py-3 px-4 text-amber-400 font-bold">30 FPS Target</td>
                  <td className="py-3 px-4">4K PSSR + Ray-Traced Shadows</td>
                  <td className="py-3 px-4">~212 GB (2TB SSD Included)</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-cyan-400">Mid-Range PC (RTX 3060 / 4060)</td>
                  <td className="py-3 px-4 text-emerald-400 font-bold">55–65 FPS</td>
                  <td className="py-3 px-4">1080p High (DLSS Quality)</td>
                  <td className="py-3 px-4">~212 GB Gen4 NVMe SSD</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-emerald-400">High-End PC (RTX 4070S / 5080)</td>
                  <td className="py-3 px-4 text-emerald-400 font-bold">80–120+ FPS</td>
                  <td className="py-3 px-4">1440p / 4K Ultra + Frame Gen</td>
                  <td className="py-3 px-4">~212 GB Gen4/Gen5 NVMe SSD</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Always-Visible SEO Internal Link Grid for All 30+ GPUs */}
        <section className="mt-12 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8">
          <h2 className="text-xl font-bold text-white mb-2">
            GTA 6 GPU Benchmark Database (30+ Graphics Cards Tested)
          </h2>
          <p className="text-sm text-slate-400 mb-6">
            Select your exact graphics card below to view dedicated 1080p, 1440p, and 4K FPS estimates and VRAM analysis:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {GPUS_DATA.map((item) => (
              <Link
                key={item.slug}
                href={`/can-i-run/${item.slug}`}
                className="bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/50 rounded-xl p-3 text-center transition group"
              >
                <div className="text-xs font-bold text-slate-200 group-hover:text-cyan-400 truncate">
                  {item.name.replace("NVIDIA GeForce ", "").replace("AMD Radeon ", "")}
                </div>
                <div className="text-[11px] text-pink-400 mt-1 font-semibold">
                  1080p: ~{item.fps1080p} FPS
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Synced 4-Question SEO FAQ Section (Matches FAQPage JSON-LD 1:1) */}
        <section className="mt-12 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-cyan-400" /> Frequently Asked Questions (GTA 6 PC Specs &amp; 2027 Release)
          </h2>
          <div className="space-y-4 text-sm">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <h3 className="font-bold text-white">1. Does GTA 6 run at 60 FPS on PS5 Pro and Xbox Series X?</h3>
              <p className="text-slate-400 mt-1">
                Console hardware is heavily CPU-bound by dense Vice City simulation and ray-traced global illumination, making a 30 FPS baseline target widely expected across PS5, PS5 Pro, and Xbox Series X|S. PS5 Pro focuses on sharper 4K PSSR upscaling and ray-traced shadows, while unlocked 60+ FPS gameplay relies on a capable gaming PC.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <h3 className="font-bold text-white">2. Can a Gaming Laptop or Steam Deck run GTA 6?</h3>
              <p className="text-slate-400 mt-1">
                Gaming laptops with an RTX 4060 (8GB), RTX 4070, or RTX 3070 Ti laptop GPU are estimated to run GTA 6 around 50 to 65 FPS at 1080p using DLSS and Frame Generation. Handhelds like the Steam Deck and ROG Ally X will face heavy bottlenecks due to shared memory and RAGE 9 ray-traced lighting.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <h3 className="font-bold text-white">3. Why is the RTX 3060 12GB better than RTX 4060 8GB for GTA 6 textures?</h3>
              <p className="text-slate-400 mt-1">
                While the RTX 4060 has a faster core and native DLSS Frame Generation, its 8GB VRAM buffer can fill up with high-resolution textures at 1440p. The RTX 3060 12GB provides 4GB of extra VRAM headroom to reduce texture pop-in and stuttering across dense areas.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <h3 className="font-bold text-white">4. When is the GTA 6 PC version expected to release?</h3>
              <p className="text-slate-400 mt-1">
                Following Rockstar&apos;s console-first launch strategy for PS5 and Xbox Series X|S, industry analysts and reports point toward a <strong>2027 PC release window</strong> rather than a simultaneous day-one PC launch.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}