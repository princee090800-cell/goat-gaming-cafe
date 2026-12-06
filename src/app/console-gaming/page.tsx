import type { Metadata } from "next";
import ExperiencePage from "@/components/ExperiencePage";

export const metadata: Metadata = { title: "PlayStation 5 Lounges — The G.O.A.T Gaming Café", description: "Private PS5 lounges at The G.O.A.T Gaming Café, Bengaluru. Jayanagar advertises three private lounges with 50-inch displays." };

export default function ConsoleGamingPage() {
  return (
    <ExperiencePage
      eyebrow="Experience 02 — PlayStation 5"
      title="Your game. Your space."
      copy="Private PS5 lounges with big-screen console gaming. Jayanagar advertises three private lounges with 50-inch displays — a room of your own for squad nights, sports games and story runs."
      image="/images/real/private-lounge-pool.webp"
      imageAlt="Real venue photograph: a private lounge with game posters on glass and red hex patterns"
      imageCaption="Real venue photograph — supplied by the owner."
      highlights={[
        ["Private lounges — Jayanagar", "Three private PS5 lounges advertised, with 50-inch console displays. As advertised in a public directory listing — to confirm with the café."],
        ["Built for groups", "Lounges are made for playing together — 1–4 players on the big screen, with your squad in the room."],
        ["Latest games", "Google reviewers praise the latest consoles with all the latest games. Confirm the title you want with the branch before you book."],
        ["New BEL Road", "Console gaming is also listed at New BEL Road. Lounge count and displays there are not published — enquire to confirm."],
      ]}
      availabilityNote="PS5 lounges are bookable by enquiry. Lounge availability, game titles and rates vary by branch and are confirmed by the café — no rates are published online."
      ctaExperience="a PS5 Lounge"
    />
  );
}
