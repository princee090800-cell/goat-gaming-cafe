import type { Metadata } from "next";
import ExperiencePage from "@/components/ExperiencePage";

export const metadata: Metadata = { title: "Racing Simulator — The G.O.A.T Gaming Café", description: "Racing simulator at The G.O.A.T Gaming Café, Bengaluru. Enquire to confirm simulator availability at Jayanagar or New BEL Road." };

export default function SimRacingPage() {
  return (
    <ExperiencePage
      eyebrow="Experience 03 — Racing Simulator"
      title="Where speed finds its form."
      copy="A racing simulator for drivers who want the wheel — high-speed laps without leaving the den. Availability and setup vary by branch, so confirm before you plan your session."
      image="/images/sup-racing-wheel.webp"
      imageAlt="Racing simulator steering wheel close-up with red ambient light"
      imageCaption="Product photograph — generated for this site. The simulator itself is advertised; confirm its setup with the branch."
      highlights={[
        ["The wheel", "A dedicated racing simulator setup — wheel, pedals and a driving seat, built for lap times and bragging rights."],
        ["Solo or head-to-head", "One driver at a time per simulator. Bring your squad and take turns — fastest lap wins the argument."],
        ["Casual or competitive", "No licence required. First-timers and regulars both get a run — ask the staff for the setup that suits you."],
        ["Branch availability", "A racing simulator is advertised at the café. Confirm which branch has it open for your session before you book."],
      ]}
      availabilityNote="The racing simulator is advertised, not owner-confirmed, and its availability varies by branch. Enquire with Jayanagar or New BEL Road to confirm it is open — no rates are published online."
      ctaExperience="the Racing Sim"
    />
  );
}
