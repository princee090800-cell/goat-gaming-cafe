import type { Metadata } from "next";
import ExperiencePage from "@/components/ExperiencePage";

export const metadata: Metadata = { title: "Streaming Room — The G.O.A.T Gaming Café", description: "Streaming room at The G.O.A.T Gaming Café, Bengaluru. Go live from the den — enquire to confirm room availability at your branch." };

export default function StreamingPage() {
  return (
    <ExperiencePage
      eyebrow="Experience 05 — Streaming Room"
      title="Go live from the den."
      copy="A streaming room for creators who want to go live from the café — your setup, your audience, the arena behind you. Room availability and setup are confirmed per branch."
      image="/images/sup-headset.webp"
      imageAlt="Black gaming headset on a stand against a dark carbon background"
      imageCaption="Product photograph — generated for this site. The streaming room is advertised; confirm its setup with the branch."
      highlights={[
        ["Built for creators", "A dedicated room to stream from — game, talk to chat, and let the den's red-and-black look do the branding for you."],
        ["Solo or small crew", "Stream solo or bring a small crew. Confirm room capacity and equipment with the branch when you enquire."],
        ["Plan ahead", "Streaming sessions are best booked in advance — enquire with your branch so the room is ready when you go live."],
        ["What to confirm", "Ask about the room's equipment, internet setup and session length — the café confirms the details per branch."],
      ]}
      availabilityNote="The streaming room is a brand-level advertised service; availability and setup are confirmed per branch. Enquire before you plan a stream — no rates are published online."
      ctaExperience="the Streaming Room"
    />
  );
}
