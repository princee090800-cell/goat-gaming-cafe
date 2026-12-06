import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { business, experiences } from "@/config/business";
import { Reveal, SectionHeading, FinalCta } from "@/components/Shared";

export const metadata: Metadata = { title: "Experiences — The G.O.A.T Gaming Café", description: "PC gaming, private PS5 lounges, racing simulator, pool and streaming rooms at The G.O.A.T Gaming Café, Bengaluru — Jayanagar and New BEL Road." };

const images: Record<string, string> = {
  pc: "/images/real/pc-stations-row.webp",
  ps5: "/images/real/private-lounge-pool.webp",
  racing: "/images/sup-racing-wheel.webp",
  pool: "/images/real/arena-pool-table.webp",
  streaming: "/images/sup-headset.webp",
};

export default function ExperiencesPage() {
  return (
    <>
      <section className="bg-cream pb-16 pt-28 lg:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="All experiences" title="Choose your arena." copy="Five ways to play at The G.O.A.T — across Jayanagar and New BEL Road. Availability and setup vary by branch; the café confirms the details for your session." />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {experiences.map((e, i) => (
            <Reveal key={e.id} delay={i * 60}>
              <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-navy/15 bg-warmwhite">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image src={images[e.id]} alt={`${e.name} at The G.O.A.T Gaming Café`} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 50vw" />
                  <span className="absolute left-4 top-4 rounded-sm bg-signature px-3 py-1.5 font-mono text-[0.65rem] font-bold tracking-[0.24em] text-warmwhite">0{i + 1} / 05</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-olive">{e.tagline}</p>
                  <h2 className="display mt-2 text-4xl font-semibold text-navy">{e.name}</h2>
                  <p className="mt-3 flex-1 leading-relaxed text-navy/70">{e.description}</p>
                  <p className="mt-3 text-sm text-navy/60">{e.players}{e.note ? ` · ${e.note}` : ""}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <Link href={e.href} className="inline-flex items-center gap-2 rounded-sm bg-navy px-5 py-3 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-warmwhite hover:bg-olive">Explore {e.name} <ArrowRight className="h-3.5 w-3.5" /></Link>
                    <Link href="/booking" className="inline-flex items-center gap-2 rounded-sm border border-navy/30 px-5 py-3 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-navy hover:bg-cream">Book Now</Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-sm text-navy/60">Also at the café: custom PC building, hardware sales and rentals, birthday and private events, and snacks and refreshments — enquire to confirm at your branch. See <Link href="/pricing" className="underline underline-offset-4">pricing</Link> for current rates (enquiry only — no rates are published online).</p>
        <p className="mt-2 text-xs text-navy/50">PC and lounge photographs are real venue photographs supplied by the owner; racing, pool-closeup and headset images are generated product photographs for this site.</p>
      </section>
      <FinalCta />
    </>
  );
}
