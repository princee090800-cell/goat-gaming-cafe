import type { Metadata } from "next";
import ExperiencePage from "@/components/ExperiencePage";

export const metadata: Metadata = { title: "Pool — The G.O.A.T Gaming Café", description: "Pool at The G.O.A.T Gaming Café, Bengaluru — a red-felt pool table in the heart of the arena. Enquire to confirm table availability." };

export default function PoolPage() {
  return (
    <ExperiencePage
      eyebrow="Experience 04 — Pool"
      title="Chalk up. Break off."
      copy="A red-felt pool table in the heart of the arena — the classic break between sessions. Rack up, break off, and settle the score while your squad waits for their turn on the PCs."
      image="/images/real/arena-pool-table.webp"
      imageAlt="Real venue photograph: the wide arena with the red pool table and glass PC rooms"
      imageCaption="Real venue photograph — supplied by the owner."
      highlights={[
        ["The table", "A full-size pool table with red felt, cues and balls — set in the open arena floor, not tucked away."],
        ["The break between games", "Pool is the natural pause between PC and console sessions — two players, one table, no booking needed for a quick frame (confirm with the branch)."],
        ["Squad friendly", "While two play, the rest of the squad watches from the lounge — pool nights are social by nature."],
        ["Branch availability", "A pool table is advertised at the café. Confirm table availability with your branch before you plan around it."],
      ]}
      availabilityNote="Pool is advertised at the café; table availability varies by branch and by how busy the arena is. Enquire with your branch to confirm — no rates are published online."
      ctaExperience="Pool"
    />
  );
}
