import type { Metadata } from "next";
import GTA6ToolsHub from "@/components/GTA6ToolsHub";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Does GTA 6 run at 60 FPS on PS5 Pro and Xbox Series X?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Console hardware is heavily CPU-bound by dense Vice City simulation and ray-traced global illumination, making a 30 FPS baseline target widely expected across PS5, PS5 Pro, and Xbox Series X|S. PS5 Pro focuses on sharper 4K PSSR upscaling and ray-traced shadows, while unlocked 60+ FPS gameplay relies on a capable gaming PC.",
      },
    },
    {
      "@type": "Question",
      name: "Can a Gaming Laptop or Steam Deck run GTA 6?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Gaming laptops with an RTX 4060 (8GB), RTX 4070, or RTX 3070 Ti laptop GPU are estimated to run GTA 6 around 50 to 65 FPS at 1080p using DLSS and Frame Generation. Handhelds like the Steam Deck and ROG Ally X will face heavy bottlenecks due to shared memory and RAGE 9 ray-traced lighting.",
      },
    },
    {
      "@type": "Question",
      name: "Why is the RTX 3060 12GB better than RTX 4060 8GB for GTA 6 textures?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "While the RTX 4060 has a faster core and native DLSS Frame Generation, its 8GB VRAM buffer can fill up with high-resolution textures at 1440p. The RTX 3060 12GB provides 4GB of extra VRAM headroom to reduce texture pop-in and stuttering across dense areas.",
      },
    },
    {
      "@type": "Question",
      name: "When is the GTA 6 PC version expected to release?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Following Rockstar's console-first launch strategy for PS5 and Xbox Series X|S, industry analysts and reports point toward a 2027 PC release window rather than a simultaneous day-one PC launch.",
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <GTA6ToolsHub />
    </>
  );
}