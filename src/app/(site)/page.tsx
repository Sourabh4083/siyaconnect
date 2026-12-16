import Link from "next/link";
import {
  BadgeCheck,
  BarChart3,
  BellRing,
  Boxes,
  CalendarCheck,
  FileText,
  Megaphone,
  MessageCircle,
  Moon,
  PhoneCall,
  ReceiptIndianRupee,
  ScanBarcode,
  ShieldCheck,
  Smartphone,
  Store,
  Users,
} from "lucide-react";

const problems = [
  { q: "Which ad actually brought customers?", a: "Ads Manager shows clicks and chats, not who walked in and paid. SiyaConnect tags every customer with the ad they came from and adds up their bills." },
  { q: "Leads forgotten after the first chat", a: "Every WhatsApp enquiry lands on one Calls page with a follow-up date, so the team calls back on time." },
  { q: "Stock, bills and salaries in notebooks", a: "Billing, stock, staff attendance and expenses live in one app that works on the counter phone, tablet or PC." },
  { q: "Profit is a guess", a: "Sales minus stock bought, expenses and staff pay, worked out from real bills, for any day, month or ad." },
];

const flow = [
  { icon: Megaphone, title: "Meta ad", text: "A customer sees your Facebook or Instagram ad and taps “Send message” (Click-to-WhatsApp) or fills a lead form." },
  { icon: MessageCircle, title: "WhatsApp chat", text: "The message arrives in SiyaConnect automatically. The customer is saved with the exact ad they came from." },
  { icon: PhoneCall, title: "Follow-up", text: "The lead appears on the Calls page. Staff call or WhatsApp in one tap and log the result: Coming, Call back, No answer." },
  { icon: ReceiptIndianRupee, title: "Billed at the shop", text: "When the customer visits and is billed, the bill is linked to the same phone number, so the lead counts as a real sale." },
  { icon: BarChart3, title: "Profit per ad", text: "See how many customers and how much billed revenue each ad and each lead source produced." },
];

const modules = [
  { icon: ReceiptIndianRupee, title: "Billing", text: "Products and salon services on one bill, Cash, UPI, Card, split and pay-later payments, open bills for customers still in the chair, 80 mm and A4 receipts." },
  { icon: MessageCircle, title: "WhatsApp", text: "Customer messages arrive in the app, bills are sent as a secure link with PDF, and payment-due, “we miss you” and servicing messages go out in one tap." },
  { icon: Boxes, title: "Stock", text: "Products with SKU and barcode, a complete stock ledger, low-stock and out-of-stock lists, purchase orders with GST amounts." },
  { icon: Users, title: "Customers & leads", text: "One record per phone number with every visit, bill, message and the ad or source (WhatsApp ad, JustDial, walk-in, referral…) that first brought them." },
  { icon: BellRing, title: "Callback & service reminders", text: "Follow-up dates for leads, wig servicing reminders 25 days after a sale and replacement reminders after 7 months, all on one Calls page." },
  { icon: CalendarCheck, title: "Staff & attendance", text: "Daily attendance, month grid, paid holidays, salaries, advances and automatic pay cuts. Staff documents stored securely." },
  { icon: BarChart3, title: "Reports", text: "Sales, money spent, profit, Cash vs Bank with a full passbook, owner withdrawals and Excel export for your accountant." },
  { icon: ShieldCheck, title: "Owner & Manager roles", text: "Managers run the counter; only the owner sees cost prices, profit, salaries and reports. Every important action is in the audit log." },
];

const faqs = [
  {
    q: "Who is SiyaConnect for?",
    a: "Salons, wig and hair-replacement studios, and other local shops that get customers from Facebook and Instagram ads and talk to them on WhatsApp.",
  },
  {
    q: "Do you use the official WhatsApp platform?",
    a: "Yes. Incoming messages come through Meta's official WhatsApp Business Platform, which also tells us which Click-to-WhatsApp ad started each chat. We never use unofficial or bulk-sender tools.",
  },
  {
    q: "How do you know a lead really became a customer?",
    a: "Customers are identified by their phone number (last 10 digits). When that number is billed at the counter, the visit and the amount are counted for the ad or source that first brought them.",
  },
  {
    q: "Do I need a computer?",
    a: "No. SiyaConnect runs in the browser on a phone, tablet or PC. Barcodes can be scanned with a USB scanner or the phone camera.",
  },
  {
    q: "Is my customers' data safe?",
    a: "Data is encrypted in transit, access is limited by role, and WhatsApp message text is deleted automatically after 90 days so the shop keeps only what it needs. See our Privacy Policy.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 lg:grid-cols-2">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white px-3 py-1 text-xs font-semibold text-brand-700">
              <Store className="h-3.5 w-3.5" /> Shop ERP + WhatsApp + Meta Ads
            </p>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Run your shop, follow every lead, and <span className="text-brand-600">know which ad made you money</span>.
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              SiyaConnect is a complete shop ERP with WhatsApp built in. Leads from your Facebook and Instagram ads arrive on
              WhatsApp, your team follows up on time, and when the customer is billed at the counter, the sale is linked back to the
              ad. Stock, billing, customer history, staff attendance and callback reminders all live in one app.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary px-5 py-3 text-base">
                Book a free demo
              </Link>
              <Link href="/features" className="btn-secondary px-5 py-3 text-base">
                See all features
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
              {["Works on phone, tablet & PC", "Made for Indian shops (₹, UPI, GST)", "Official WhatsApp Business Platform"].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <BadgeCheck className="h-4 w-4 text-brand-600" /> {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Product preview */}
          <div className="card relative">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-500">Customers by source · this month</p>
              <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700">Owner view</span>
            </div>
            <table className="mt-4 w-full text-left text-sm">
              <thead className="text-xs text-slate-500">
                <tr>
                  <th className="pb-2">Source</th>
                  <th className="pb-2">Leads</th>
                  <th className="pb-2">Visited</th>
                  <th className="pb-2">Billed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  ["Ad: Hair patch offer", "96", "31", "₹1,84,500"],
                  ["Ad: Wig servicing", "42", "19", "₹38,000"],
                  ["WhatsApp (no ad)", "27", "11", "₹21,400"],
                  ["JustDial", "18", "4", "₹9,800"],
                  ["Walk-in", "–", "23", "₹46,200"],
                ].map((r) => (
                  <tr key={r[0]}>
                    <td className="py-2 font-medium text-slate-800">{r[0]}</td>
                    <td className="py-2 text-slate-600">{r[1]}</td>
                    <td className="py-2 text-slate-600">{r[2]}</td>
                    <td className="py-2 font-semibold text-brand-700">{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-5 rounded-lg bg-slate-50 p-3 text-sm">
              <p className="flex items-center gap-2 font-medium text-slate-800">
                <MessageCircle className="h-4 w-4 text-brand-600" /> New WhatsApp lead
              </p>
              <p className="mt-1 text-slate-600">“Hi, I saw your hair patch ad. What is the price?” · from ad <em>Hair patch offer</em></p>
            </div>
            <p className="mt-3 text-xs text-slate-400">Illustrative example.</p>
          </div>
        </div>
      </section>

      {/* Problems we solve */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-center text-3xl font-bold tracking-tight">How SiyaConnect helps your shop</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">Built from the day-to-day problems of a real salon and hair studio.</p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {problems.map((p) => (
            <div key={p.q} className="card">
              <h3 className="font-semibold text-slate-900">{p.q}</h3>
              <p className="mt-2 leading-7 text-slate-600">{p.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Flow */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-bold tracking-tight">From ad click to verified sale</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">One connected flow, so no lead is lost between the ad, the chat and the counter.</p>
          <ol className="mt-12 grid gap-6 md:grid-cols-5">
            {flow.map((s, i) => (
              <li key={s.title} className="card">
                <div className="flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white">{i + 1}</span>
                  <s.icon className="h-5 w-5 text-brand-700" />
                </div>
                <h3 className="mt-4 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Modules */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl font-bold tracking-tight">Everything your shop needs, in one app</h2>
        <p className="mt-3 max-w-3xl text-slate-600">
          SiyaConnect runs the full back office, so the numbers behind every campaign come from real bills, real stock costs and real staff pay.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((f) => (
            <div key={f.title} className="card">
              <f.icon className="h-6 w-6 text-brand-700" />
              <h3 className="mt-3 font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">{f.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 grid gap-4 text-sm text-slate-600 sm:grid-cols-4">
          {[
            [Smartphone, "Phone, tablet or PC"],
            [ScanBarcode, "Barcode & camera scanning"],
            [FileText, "Bills as WhatsApp link + PDF"],
            [Moon, "Night mode for late hours"],
          ].map(([Icon, t]) => {
            const I = Icon as typeof Smartphone;
            return (
              <p key={t as string} className="flex items-center gap-2">
                <I className="h-5 w-5 text-brand-600" /> {t as string}
              </p>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-center text-3xl font-bold tracking-tight">Frequently asked questions</h2>
          <dl className="mt-8 divide-y divide-slate-200">
            {faqs.map((f) => (
              <div key={f.q} className="py-5">
                <dt className="font-semibold text-slate-900">{f.q}</dt>
                <dd className="mt-2 leading-7 text-slate-600">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-900">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-16 text-center">
          <h2 className="text-3xl font-bold text-white">Know which ad actually filled your shop.</h2>
          <p className="max-w-2xl text-brand-100">Get a free demo of SiyaConnect with your own shop&apos;s products and services.</p>
          <Link href="/contact" className="btn bg-white px-6 py-3 text-base text-brand-900 hover:bg-brand-50">
            Contact us
          </Link>
        </div>
      </section>
    </>
  );
}
