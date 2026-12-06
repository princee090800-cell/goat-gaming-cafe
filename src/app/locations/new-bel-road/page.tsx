import type { Metadata } from "next";
import BranchDetail from "@/components/BranchDetail";

export const metadata: Metadata = { title: "New BEL Road — The G.O.A.T Gaming Café", description: "The G.O.A.T Gaming Café, New BEL Road — 4th Floor, The Legend, 45, New BEL Road, Mathikere, Bengaluru. PC gaming, PS5 lounges, racing sim and pool." };

export default function NewBelRoadPage() {
  return <BranchDetail branchId="new-bel-road" image="/images/real/private-lounge-pool.webp" imageAlt="Real venue photograph: a private lounge with game posters on glass and red hex patterns" />;
}
