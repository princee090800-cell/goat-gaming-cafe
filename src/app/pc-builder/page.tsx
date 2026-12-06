import type { Metadata } from "next";
import ExperiencePage from "@/components/ExperiencePage";

export const metadata: Metadata = { title: "Custom PC Builder — The G.O.A.T Gaming Café", description: "Custom PC building enquiries at The G.O.A.T Gaming Café, Bengaluru. Tell the café your budget and your games — they'll confirm what's possible." };

export default function PcBuilderPage() {
  return (
    <ExperiencePage
      eyebrow="Custom PC Building"
      title="Your rig. Built right."
      copy="Custom PC building is a brand-level advertised service at The G.O.A.T — a rig specced around your games, your budget and the parts available. Tell the café what you need and they'll confirm what's possible."
      image="/images/real/pc-stations-portrait.webp"
      imageAlt="Real venue photograph: gaming PC towers with red lighting above the stations"
      imageCaption="Real venue photograph — supplied by the owner."
      highlights={[
        ["Specced around your games", "Tell the café which games you play and at what settings — the build follows your actual use, not a generic parts list."],
        ["Parts & pricing", "Parts availability and prices change constantly. The café confirms current parts and pricing when you enquire — nothing is quoted here."],
        ["Built by people who play", "The same team that maintains 20 arena PCs builds your rig — ask them anything before you commit."],
        ["What to confirm", "Budget, timeline, warranty and delivery are all confirmed per enquiry. No build is promised until the café confirms it."],
      ]}
      availabilityNote="Custom PC building is advertised as a service of the brand; availability, parts and pricing are confirmed per enquiry. No builds, prices or timelines are published on this site."
      ctaExperience="a Custom PC"
    />
  );
}
