import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Pricing",
  description: "SiyaConnect plans for single shops and multi-store businesses.",
};

// TODO: put your real prices here (e.g. "₹2,999 / month"). Keep "Contact us" if you quote per client.
const plans = [
  {
    name: "Starter",
    price: "Contact us",
    for: "One shop getting started with Meta ads",
    features: ["Billing & receipts on WhatsApp", "Stock & purchase orders", "Customers & Calls page", "WhatsApp messages in the app", "Owner & Manager logins"],
  },
  {
    name: "Growth",
    price: "Contact us",
    for: "Shops running ads every month",
    features: ["Everything in Starter", "Leads & revenue by Meta ad", "Staff attendance & salary", "Service / replacement reminders", "Sales, profit and Cash vs Bank reports"],
    featured: true,
  },
  {
    name: "Done-for-you",
    price: "Custom",
    for: "Shops that want us to run their ads too",
    features: ["Everything in Growth", "Facebook & Instagram ads run by our team", "Monthly campaign profit review", "Data setup and staff training", "Priority support"],
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero eyebrow="Pricing" title="Simple plans, no hidden charges" intro="Prices exclude GST. Meta charges for WhatsApp template messages separately, at Meta's published rates, directly to the payment method on your WhatsApp Business Account." />
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-16 md:grid-cols-3">
        {plans.map((p) => (
          <div key={p.name} className={`card flex flex-col ${p.featured ? "border-brand-600 ring-2 ring-brand-100" : ""}`}>
            <h2 className="text-lg font-semibold">{p.name}</h2>
            <p className="mt-1 text-sm text-slate-500">{p.for}</p>
            <p className="mt-6 text-3xl font-bold">{p.price}</p>
            <ul className="mt-6 flex-1 space-y-2 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-brand-600" />{f}</li>
              ))}
            </ul>
            <Link href="/contact" className={p.featured ? "btn-primary mt-8" : "btn-secondary mt-8"}>Get a quote</Link>
          </div>
        ))}
      </div>
      <p className="mx-auto max-w-3xl px-4 pb-16 text-center text-sm text-slate-500">
        See our <Link href="/refund-policy" className="underline">Refund & Cancellation Policy</Link>.
      </p>
    </>
  );
}
