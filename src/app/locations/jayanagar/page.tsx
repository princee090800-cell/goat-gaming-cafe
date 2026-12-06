import type { Metadata } from "next";
import BranchDetail from "@/components/BranchDetail";

export const metadata: Metadata = { title: "Jayanagar — The G.O.A.T Gaming Café", description: "The G.O.A.T Gaming Café, Jayanagar — 94, Aikya Complex, 2nd Floor, Ashoka Pillar Road, above Domino's. PC gaming, PS5 lounges, racing sim and pool. 8:00 AM – 11:00 PM." };

export default function JayanagarPage() {
  return <BranchDetail branchId="jayanagar" image="/images/real/reception-goat-signage.webp" imageAlt="Real venue photograph: the reception desk with red THE G.O.A.T signage" />;
}
