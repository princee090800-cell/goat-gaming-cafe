import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Phone, MessageCircle, Star } from "lucide-react";
import { business } from "@/config/business";
import { Reveal, SectionHeading, FinalCta } from "@/components/Shared";

export const metadata: Metadata = { title: "Locations — The G.O.A.T Gaming Café", description: "Two branches of The G.O.A.T Gaming Café in Bengaluru: Jayanagar (above Domino's, Ashoka Pillar Road) and New BEL Road (The Legend, Mathikere)." };

export default function LocationsPage() {
  return (
    <>
      <section className="bg-cream pb-16 pt-28 lg:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Locations" title="Two dens. Bengaluru." copy="Jayanagar and New BEL Road — pick your branch and it carries through your whole booking. Both run the same black-and-red standard." />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {business.branches.map((b, i) => (
            <Reveal key={b.id} delay={i * 100}>
              <article className="flex h-full flex-col overflow-hidden rounded-sm border border-navy/15 bg-warmwhite">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image src={i === 0 ? "/images/real/reception-goat-signage.webp" : "/images/real/private-lounge-pool.webp"} alt={i === 0 ? "Real venue photograph: the reception desk with red THE G.O.A.T signage" : "Real venue photograph: a private lounge with game posters on glass"} fill className="object-cover object-top" sizes="(max-width: 1024px) 100vw, 50vw" />
                  <span className="absolute left-4 top-4 rounded-sm bg-signature px-3 py-1.5 font-mono text-[0.65rem] font-bold tracking-[0.24em] text-warmwhite">{b.label}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="display text-4xl font-semibold text-navy">{b.name}</h2>
                  <p className="mt-2 flex gap-2 text-sm leading-relaxed text-navy/70"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-clay" />{b.address}</p>
                  <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-navy/70">
                    <span className="flex items-center gap-1.5"><Star className="h-4 w-4 fill-clay text-clay" /> {b.rating} ★ on Google (as listed)</span>
                    <span>{b.hours}{b.hoursVerified ? " (verified)" : " (as listed — confirm)"}</span>
                  </p>
                  <p className="mt-1 text-sm text-navy/70">PC gaming · PS5 lounges · Racing sim · Pool</p>
                  <p className="mt-2 text-xs text-navy/50">Source: {b.source}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <Link href={`/locations/${b.id}`} className="inline-flex items-center gap-2 rounded-sm bg-navy px-5 py-3 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-warmwhite hover:bg-olive">View Branch <ArrowRight className="h-3.5 w-3.5" /></Link>
                    <a href={b.phoneHref} className="inline-flex items-center gap-2 rounded-sm border border-navy/30 px-5 py-3 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-navy hover:bg-cream"><Phone className="h-3.5 w-3.5" /> {b.phoneDisplay}</a>
                    <a href={b.whatsappBase} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm border border-navy/30 px-5 py-3 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-navy hover:bg-cream"><MessageCircle className="h-3.5 w-3.5" /> WhatsApp</a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 overflow-hidden rounded-sm border border-navy/15">
          <iframe title="Map — The G.O.A.T Gaming Café, Jayanagar, Bengaluru" src={business.branches[0].mapsEmbed} className="h-[320px] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
