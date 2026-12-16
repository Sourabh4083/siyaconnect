import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { business, formatAddress } from "@/config/business";

export const metadata: Metadata = { title: "About us", description: `About ${business.brandName}.` };

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title={`About ${business.brandName}`} />
      <div className="prose-legal mx-auto max-w-3xl px-4 py-12">
        <p>
          {business.brandName} is a business-messaging and lead-management service run by <strong>{business.legalName}</strong>,
          an enterprise registered in India under the Ministry of MSME&apos;s Udyam scheme (Udyam Registration No. {business.udyamNumber}).
        </p>
        <p>
          We built SiyaConnect inside a working salon and hair-replacement studio, to solve our own problems: leads from
          Facebook and Instagram ads were lost after the first WhatsApp chat, stock and salaries were kept in notebooks, and nobody
          could say which ad actually brought paying customers.
        </p>
        <p>
          SiyaConnect manages leads from Meta ads through WhatsApp. Every lead is tracked and linked to the shop&apos;s ERP, so a
          conversion is confirmed only when the customer is billed at the counter. The ERP also handles stock, billing, customer
          history, staff attendance and callback reminders, so the shop can calculate the exact profit and loss of every campaign.
        </p>
        <h2>What we do</h2>
        <ul>
          <li>Provide the SiyaConnect shop ERP: billing, stock, customers, staff attendance, reminders and reports</li>
          <li>Connect the shop&apos;s WhatsApp Business number through Meta&apos;s official WhatsApp Business Platform</li>
          <li>Plan and run Facebook and Instagram lead-generation campaigns for local businesses</li>
          <li>Track every lead from ad to bill, so each campaign shows its real profit</li>
        </ul>
        <h2>Company details</h2>
        <table>
          <tbody>
            <tr><th>Legal name</th><td>{business.legalName}</td></tr>
            <tr><th>Type of organisation</th><td>{business.organisationType}</td></tr>
            <tr><th>Udyam Registration No.</th><td>{business.udyamNumber}</td></tr>
            {business.gstin ? <tr><th>GSTIN</th><td>{business.gstin}</td></tr> : null}
            <tr><th>Registered address</th><td>{formatAddress()}</td></tr>
            <tr><th>Phone</th><td>{business.phone}</td></tr>
            <tr><th>Email</th><td><a href={`mailto:${business.supportEmail}`}>{business.supportEmail}</a></td></tr>
            <tr><th>Website</th><td>{business.siteUrl}</td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
