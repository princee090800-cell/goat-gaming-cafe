"use client";
import { useState } from "react";
import Image from "next/image";
import { business } from "@/config/business";

// 7 scroll/select stages. Specs are Jayanagar's ADVERTISED specs only —
// never assigned to New BEL Road. Images are generated supplementals /
// real venue photos, never presented as spec sheets.
const steps = [
  { n: "01", name: "The Complete Setup", img: "/images/real/pc-stations-row.webp", alt: "Real venue photograph: a row of PC gaming stations with Cybeart chairs at The G.O.A.T Gaming Café", note: "The full station, ready when you sit down. Jayanagar advertises 20 high-performance PCs — confirm current setups with your branch." },
  { n: "02", name: "Graphics Performance", img: "/images/real/pc-stations-portrait.webp", alt: "Real venue photograph: gaming PC towers with red lighting above the stations", note: "Advertised at Jayanagar: NVIDIA RTX 4060 graphics. As advertised in a public directory listing — to confirm with the café." },
  { n: "03", name: "The Display", img: "/images/real/private-lounge-pool.webp", alt: "Real venue photograph: private lounge with game posters and a large display", note: "Advertised at Jayanagar: displays up to 360Hz, and 50-inch displays in the PS5 lounges. As advertised — to confirm." },
  { n: "04", name: "The Keyboard", img: "/images/sup-keyboard-macro.webp", alt: "Macro photograph of a mechanical gaming keyboard with red backlight", note: "Mechanical keyboards at every station — part of the maintained setup players praise in Google reviews." },
  { n: "05", name: "The Gaming Mouse", img: "/images/sup-mouse-macro.webp", alt: "Macro photograph of a black gaming mouse with red accent light", note: "Responsive, comfortable mice — built for long sessions, not just first impressions." },
  { n: "06", name: "The Headset", img: "/images/sup-headset.webp", alt: "Black gaming headset on a stand against a dark carbon background", note: "Headsets for focused play — hear the game, not the room." },
  { n: "07", name: "The Player Station", img: "/images/real/arena-wide.webp", alt: "Real venue photograph: the wide gaming arena at The G.O.A.T Gaming Café", note: "Everything together: the arena, the stations, the squad. New BEL Road specs are not published — enquire to confirm." },
];

export default function HardwareShowcase() {
  const [active, setActive] = useState(0);
  const s = steps[active];
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="relative lg:col-span-7">
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-navy/15 bg-navy">
          <Image key={s.img} src={s.img} alt={s.alt} fill className="object-cover fade-up" sizes="(max-width: 1024px) 100vw, 58vw" />
          <span className="absolute left-4 top-4 rounded-sm bg-signature px-3 py-1.5 font-mono text-[0.65rem] font-bold tracking-[0.24em] text-warmwhite">{s.n} / 07</span>
          <svg className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block" viewBox="0 0 800 600" fill="none" aria-hidden="true">
            <path className="draw-line" d="M40 60 H180 M40 60 V140" stroke="#F3F0EA" strokeWidth="1.5" />
            <circle cx="40" cy="60" r="4" fill="#D71920" />
          </svg>
        </div>
        <div className="mt-3 flex gap-1.5" role="tablist" aria-label="Hardware stages">
          {steps.map((st, i) => (
            <button key={st.n} type="button" role="tab" aria-selected={active === i} aria-label={st.name} onClick={() => setActive(i)} className={`h-1.5 flex-1 rounded-full transition-colors ${active === i ? "bg-signature" : "bg-navy/15 hover:bg-navy/30"}`} />
          ))}
        </div>
      </div>
      <div className="lg:col-span-5">
        <div className="flex flex-col gap-1">
          {steps.map((st, i) => (
            <button key={st.n} type="button" onClick={() => setActive(i)} aria-pressed={active === i} className={`flex items-baseline gap-4 border-b border-navy/10 px-2 py-3.5 text-left transition-colors ${active === i ? "bg-cream" : "hover:bg-cream/60"}`}>
              <span className={`font-mono text-xs font-bold ${active === i ? "text-olive" : "text-navy/40"}`}>{st.n}</span>
              <span className={`font-display text-2xl font-semibold uppercase leading-none ${active === i ? "text-navy" : "text-navy/55"}`}>{st.name}</span>
            </button>
          ))}
        </div>
        <p className="mt-5 text-sm leading-relaxed text-navy/70">{s.note}</p>
        <p className="mt-3 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-navy/50">
          {business.advertisedSpecs.source}. No frame-rate benchmarks are claimed.
        </p>
      </div>
    </div>
  );
}
