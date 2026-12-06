import type { Metadata } from "next";
import ExperiencePage from "@/components/ExperiencePage";

export const metadata: Metadata = { title: "PC Gaming — The G.O.A.T Gaming Café", description: "High-performance PC gaming at The G.O.A.T Gaming Café, Bengaluru. Jayanagar advertises 20 PCs with NVIDIA RTX 4060 graphics and displays up to 360Hz." };

export default function PcGamingPage() {
  return (
    <ExperiencePage
      eyebrow="Experience 01 — PC Gaming"
      title="PC Gaming."
      copy="High-performance PC gaming in the black-and-red arena. Jayanagar advertises 20 gaming PCs with NVIDIA RTX 4060 graphics and displays up to 360Hz — built for ranked grinds, squad nights and long sessions."
      image="/images/real/pc-stations-row.webp"
      imageAlt="Real venue photograph: a row of PC gaming stations with Cybeart chairs"
      imageCaption="Real venue photograph — supplied by the owner."
      highlights={[
        ["Advertised hardware — Jayanagar", "20 high-performance gaming PCs, NVIDIA RTX 4060 graphics, displays up to 360Hz. As advertised in a public directory listing — to confirm with the café."],
        ["Built for squads", "Stations side by side, so your squad plays together — Valorant, CS and whatever your group runs. Confirm game availability with the branch."],
        ["Comfortable for long sessions", "Cybeart gaming chairs, maintained setups and a clean, air-conditioned room — the things Google reviewers keep praising."],
        ["New BEL Road", "PC gaming is also listed at New BEL Road. Its hardware specs are not published — enquire to confirm what is installed there."],
      ]}
      availabilityNote="PC gaming is available at both branches. Jayanagar's specs are advertised, not owner-confirmed; New BEL Road's specs are not published. No hourly rates are published online — enquire for current rates and the café will confirm availability and pricing for your session."
      ctaExperience="PC Gaming"
    />
  );
}
