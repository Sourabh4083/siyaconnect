import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { business, formatAddress } from "@/config/business";

export const metadata: Metadata = { title: "Contact us", description: `Contact ${business.brandName}.` };

const digits = business.phone.replace(/\D/g, "");
const waLink = `https://wa.me/${digits}?text=${encodeURIComponent("Hi SiyaConnect, I would like a demo.")}`;

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to us" intro="Book a free demo, ask about pricing or get support." />
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-16 md:grid-cols-3">
        <a href={waLink} target="_blank" rel="noreferrer" className="card hover:border-brand-600">
          <MessageCircle className="h-6 w-6 text-brand-600" />
          <h2 className="mt-3 font-semibold">WhatsApp us</h2>
          <p className="mt-1 text-sm text-slate-600">{business.phone}</p>
        </a>
        <a href={`tel:${business.phone.replace(/\s/g, "")}`} className="card hover:border-brand-600">
          <Phone className="h-6 w-6 text-brand-600" />
          <h2 className="mt-3 font-semibold">Call us</h2>
          <p className="mt-1 text-sm text-slate-600">{business.phone}</p>
        </a>
        <a href={`mailto:${business.supportEmail}?subject=${encodeURIComponent("SiyaConnect demo")}`} className="card hover:border-brand-600">
          <Mail className="h-6 w-6 text-brand-600" />
          <h2 className="mt-3 font-semibold">Email us</h2>
          <p className="mt-1 text-sm text-slate-600">{business.supportEmail}</p>
        </a>
      </div>
      <div className="mx-auto grid max-w-6xl gap-6 px-4 pb-16 md:grid-cols-2">
        <div className="card space-y-4">
          <div>
            <h2 className="text-lg font-semibold">{business.legalName}</h2>
            <p className="text-sm text-slate-500">Udyam Registration No. {business.udyamNumber}</p>
          </div>
          <p className="flex gap-3 text-slate-700"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />{formatAddress()}</p>
          <p className="flex gap-3 text-slate-700"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />{business.businessHours}</p>
        </div>
        <div className="card text-sm text-slate-600">
          <h2 className="text-lg font-semibold text-slate-900">Grievance Officer</h2>
          <p className="mt-2">{business.grievanceOfficer.name}</p>
          <p><a href={`mailto:${business.grievanceOfficer.email}`} className="underline">{business.grievanceOfficer.email}</a></p>
          <p className="mt-3">For privacy questions or data deletion, see our <a href="/data-deletion" className="underline">Data Deletion</a> page.</p>
        </div>
      </div>
    </>
  );
}
