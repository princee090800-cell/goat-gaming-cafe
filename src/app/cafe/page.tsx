import type { Metadata } from "next";
import ExperiencePage from "@/components/ExperiencePage";

export const metadata: Metadata = { title: "Café — Snacks & Refreshments — The G.O.A.T Gaming Café", description: "Snacks and refreshments at The G.O.A.T Gaming Café, Bengaluru — budget-friendly, praised in Google reviews. Ask the branch what's on the counter." };

export default function CafePage() {
  return (
    <ExperiencePage
      eyebrow="The Café"
      title="Fuel the grind."
      copy="Snacks and refreshments at The G.O.A.T — budget-friendly, right in the arena, and praised in Google reviews. Grab something between matches without leaving your squad."
      image="/images/sup-snacks.webp"
      imageAlt="Flat-lay of cafe snacks and cold drinks on a dark table with red accent light"
      imageCaption="Photograph — generated for this site. Ask the branch what's actually on the counter today."
      highlights={[
        ["Budget friendly", "Google reviewers call the snacks budget-friendly — fuel for long sessions that doesn't eat your gaming budget."],
        ["Right in the arena", "No need to leave the den to eat. Snacks and refreshments are served in the café, steps from your station."],
        ["Between matches", "Order during a break, eat between games, get back to the grind. That's the whole point of a café inside a gaming den."],
        ["What's on today", "The menu changes — ask the branch what's available when you book or when you walk in."],
      ]}
      availabilityNote="Snacks and refreshments are available at the café; the exact menu and prices are confirmed at the branch. No menu or prices are published on this site."
      ctaExperience="Snacks"
    />
  );
}
