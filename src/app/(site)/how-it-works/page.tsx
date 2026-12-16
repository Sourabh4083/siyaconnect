import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "How it works",
  description: "How SiyaConnect turns a Meta ad into a WhatsApp lead, a follow-up and a verified bill in your shop.",
};

const steps = [
  {
    title: "1. We set up your shop",
    text: "We load your products, prices, salon services, staff and opening Cash and Bank balances into SiyaConnect, and create Owner and Manager logins. Your team can start billing the same day.",
  },
  {
    title: "2. We connect your WhatsApp Business number",
    text: "Your WhatsApp Business number is connected to SiyaConnect through Meta's official WhatsApp Business Platform. From then on, every customer message arrives in the app.",
  },
  {
    title: "3. Run ads on Facebook and Instagram",
    text: "You (or our team) run Click-to-WhatsApp or lead-form ads. When someone messages from an ad, Meta tells SiyaConnect which ad it was, and the customer is saved with that ad as their source.",
  },
  {
    title: "4. Follow up from the Calls page",
    text: "New leads appear under To call today. Staff call or WhatsApp in one tap, log the result and set a follow-up date. Nobody is forgotten.",
  },
  {
    title: "5. The customer visits and is billed",
    text: "At the counter, the manager bills as usual. Because the bill carries the same phone number, the lead is closed as Visited and the bill amount is counted for the ad that brought them. The customer gets the bill on WhatsApp.",
  },
  {
    title: "6. Reminders bring them back",
    text: "Servicing reminders 25 days after a wig or hair-patch sale, replacement reminders after 7 months, and payment-due or “we miss you” messages keep customers returning.",
  },
  {
    title: "7. See real profit",
    text: "The owner sees sales, money spent and profit, plus customers and billed revenue for every ad and lead source. Stop the ads that don't sell and spend more on the ones that do.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero eyebrow="How it works" title="From ad to bill, step by step" />
      <div className="mx-auto max-w-3xl px-4 py-16">
        <ol className="space-y-6">
          {steps.map((s) => (
            <li key={s.title} className="card">
              <h2 className="text-lg font-semibold">{s.title}</h2>
              <p className="mt-2 leading-7 text-slate-600">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/contact" className="btn-primary">Book a free demo</Link>
          <Link href="/features" className="btn-secondary">See all features</Link>
        </div>
      </div>
    </>
  );
}
