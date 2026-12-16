import type { Metadata } from "next";
import Link from "next/link";
import { BarChart3, BellRing, Boxes, CalendarCheck, MessageCircle, ReceiptIndianRupee, ShieldCheck, Users } from "lucide-react";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Features",
  description: "Billing, stock, WhatsApp, Meta ad lead tracking, callback reminders, staff attendance and profit reports for salons and shops.",
};

const sections = [
  {
    icon: MessageCircle,
    title: "WhatsApp & Meta Ads",
    items: [
      "Customer WhatsApp messages arrive in the app automatically through Meta's official WhatsApp Business Platform",
      "Click-to-WhatsApp ads: each customer is saved with the Facebook or Instagram ad they came from (ad and headline)",
      "Lead source for every customer: WhatsApp ad, WhatsApp, walk-in, phone call, JustDial, Instagram, Facebook, Google or referral",
      "Bills sent on WhatsApp as a secret link: the customer views the bill and downloads a PDF without logging in; the link expires after 10 days and the owner can switch it off",
      "One-tap WhatsApp messages for payment due, “we miss you”, and servicing and replacement reminders, with wording you can change",
      "WhatsApp message text is deleted automatically after 90 days, so the shop keeps only what it needs",
    ],
  },
  {
    icon: Users,
    title: "Leads & Calls page",
    items: [
      "Paste many phone numbers at once from JustDial, WhatsApp or callers; invalid and duplicate numbers are flagged",
      "Lists for To call today, Coming, Call later and Closed",
      "Tap to call or open WhatsApp; log Coming, Call back, No answer or Not interested with a follow-up date and note",
      "A lead closes automatically as Visited when a bill is made for the same number",
      "Bill screen shows when a customer came after a call",
    ],
  },
  {
    icon: BellRing,
    title: "Service & replacement reminders",
    items: [
      "Selling a product from a “needs servicing” category (for example wigs and hair patches) creates a reminder due 25 days later",
      "A later bill from the same customer counts as the servicing visit and starts the next 25 days",
      "Seven months after purchase, the reminder becomes a replacement reminder",
      "Editing or cancelling a bill updates its reminders",
    ],
  },
  {
    icon: ReceiptIndianRupee,
    title: "Billing",
    items: [
      "Scan or search products, tap saved salon services or add a one-off service",
      "Discounts, and payment by Cash, UPI or Card, including split payments",
      "Pay later: track the balance and collect it in one or more payments",
      "Open bills for customers still in the shop, with the staff handling them",
      "Returning customers suggested by name and phone, with their visit history",
      "Printable receipts for 80 mm thermal rolls or A4; safe retry never creates a bill twice",
    ],
  },
  {
    icon: Boxes,
    title: "Stock & purchase orders",
    items: [
      "Products with auto numbers, category, SKU, barcode, selling and cost price",
      "Every stock change recorded in a ledger with who, when and why",
      "Low-stock and out-of-stock lists with per-product thresholds",
      "USB barcode scanners and phone-camera scanning",
      "Purchase orders with part deliveries, payment method and CGST/SGST amounts",
      "Prices & Margins: profit per unit, margin and stock value (owner only)",
    ],
  },
  {
    icon: CalendarCheck,
    title: "Staff, attendance & salary",
    items: [
      "Staff records with masked Aadhaar and secure document uploads",
      "Daily attendance (Present, Holiday, Absent, Half day) with an All present button and a month grid",
      "4 paid holidays a month, shop-closed days and automatic pay cuts or extra pay",
      "Monthly salary, salary payments and cash advances",
    ],
  },
  {
    icon: BarChart3,
    title: "Reports & money",
    items: [
      "Sales: products sold, services done, discounts and money received",
      "Money spent: stock bought, shop expenses and each day's share of staff pay",
      "Profit = Sales − Money spent, for today, 7 days, 30 days, this month or any dates",
      "Cash vs Bank with a passbook of every entry, cash deposits and owner withdrawals",
      "Customers and billed revenue by ad and lead source",
      "Excel export of products, bills, sales, expenses, salaries and stock activity",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Security & reliability",
    items: [
      "Owner and Manager roles: managers never see cost prices, profit or salaries",
      "Passwords stored only as Argon2id hashes; every request re-checks the user",
      "Money calculated in whole paise; stock can never go negative or be sold twice",
      "Audit log of logins, bills, payments, price and settings changes",
      "Works on phone, tablet and PC, with night mode",
    ],
  },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title="Everything between the ad and the bill"
        intro="SiyaConnect joins WhatsApp, Meta ads and a full shop ERP, so marketing and sales use the same numbers."
      />
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-16 md:grid-cols-2">
        {sections.map((s) => (
          <section key={s.title} className="card">
            <div className="flex items-center gap-2">
              <s.icon className="h-5 w-5 text-brand-700" />
              <h2 className="text-lg font-semibold">{s.title}</h2>
            </div>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600">
              {s.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="pb-16 text-center">
        <Link href="/contact" className="btn-primary px-6 py-3 text-base">Book a free demo</Link>
      </div>
    </>
  );
}
