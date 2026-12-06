import type { Metadata } from "next";
import Link from "next/link";
import BookingFlow from "@/components/BookingFlow";
import { SectionHeading } from "@/components/Shared";
import { business } from "@/config/business";

export const metadata: Metadata = { title: "Book a Session — The G.O.A.T Gaming Café", description: "Enquire about a gaming session at The G.O.A.T Gaming Café, Bengaluru. Choose your branch and experience, pick a preferred date and time, and send the enquiry on WhatsApp." };

export default function BookingPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 pb-20 pt-28 sm:px-6 lg:px-8 lg:pt-32">
      <SectionHeading eyebrow="Book a session" title="Your arena awaits." copy="A few simple steps — an enquiry, not a confirmed booking. Pick your branch first; it carries through the whole journey. The café confirms availability and pricing after you send it." />
      <p className="mt-4 text-sm text-navy/60">Listed hours: {business.hoursListed} ({business.hoursNote}). Jayanagar hours are verified via Places; New BEL Road hours are as listed. Preferred times are requests, not confirmed availability.</p>
      <div className="mt-10 rounded-sm border border-navy/15 bg-warmwhite p-5 sm:p-8">
        <BookingFlow />
      </div>
      <p className="mt-6 text-xs leading-relaxed text-navy/55">
        No account is created and no payment is collected here. Your details go only into the WhatsApp message you choose to send to the branch you selected. See the <Link href="/privacy" className="underline underline-offset-4">Privacy Policy</Link>.
      </p>
    </section>
  );
}
