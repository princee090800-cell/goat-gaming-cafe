import type { Metadata } from "next";
import ExperiencePage from "@/components/ExperiencePage";

export const metadata: Metadata = { title: "Birthday & Private Events — The G.O.A.T Gaming Café", description: "Birthday parties and private gaming events at The G.O.A.T Gaming Café, Bengaluru. Enquire to confirm availability, packages and pricing at your branch." };

export default function PrivateEventsPage() {
  return (
    <ExperiencePage
      eyebrow="Events — Private"
      title="Your party. Your arena."
      copy="Birthday parties and private gaming events at The G.O.A.T — your squad, your games, your den. Tell the café what you're planning and they'll confirm what's possible at your branch."
      image="/images/real/arena-wide.webp"
      imageAlt="Real venue photograph: the wide gaming arena at The G.O.A.T Gaming Café"
      imageCaption="Real venue photograph — supplied by the owner."
      highlights={[
        ["Birthday parties", "A birthday in the arena — gaming with your squad, pool between matches, snacks on the counter. Enquire with your branch for packages."],
        ["Private sessions", "Book the den for your group — a private block of time for your crew, your games, your rules (within the house rules)."],
        ["Squad tournaments", "Want a mini-tournament for your group? Ask the café — they can tell you what formats work at each branch."],
        ["What to confirm", "Availability, group size, duration, food and pricing are all confirmed per branch — nothing here is a fixed package."],
      ]}
      availabilityNote="Birthday parties and private events are brand-level advertised services. No packages, capacities or prices are published — enquire with Jayanagar or New BEL Road and the café will confirm availability and pricing for your date."
      ctaExperience="a Private Event"
    />
  );
}
