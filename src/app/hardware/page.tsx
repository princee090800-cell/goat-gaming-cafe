import type { Metadata } from "next";
import ExperiencePage from "@/components/ExperiencePage";

export const metadata: Metadata = { title: "Hardware Sales & Rentals — The G.O.A.T Gaming Café", description: "Hardware sales and rentals at The G.O.A.T Gaming Café, Bengaluru. Enquire to confirm what's in stock and current prices." };

export default function HardwarePage() {
  return (
    <ExperiencePage
      eyebrow="Hardware"
      title="Gear up. Or rent it."
      copy="Hardware sales and rentals are brand-level advertised services at The G.O.A.T — from full PCs to the parts that make them fast. Stock and prices change constantly, so the café confirms everything per enquiry."
      image="/images/sup-keyboard-macro.webp"
      imageAlt="Macro photograph of a mechanical gaming keyboard with red backlight"
      imageCaption="Product photograph — generated for this site."
      highlights={[
        ["Hardware sales", "Gaming PCs, components and peripherals — ask the café what's in stock and what it costs today. Nothing is priced here."],
        ["Hardware rentals", "Need a rig for an event, a tournament or a trial run? Ask about rentals — availability and rates are confirmed per enquiry."],
        ["Tried in the arena first", "The café's own stations run the same class of hardware it sells — play on it here, then decide."],
        ["What to confirm", "Stock, condition (new vs ex-arena), warranty and delivery are all confirmed by the café per enquiry."],
      ]}
      availabilityNote="Hardware sales and rentals are advertised services of the brand. No stock list or prices are published — enquire with your branch and the café will confirm what's available."
      ctaExperience="Hardware"
    />
  );
}
