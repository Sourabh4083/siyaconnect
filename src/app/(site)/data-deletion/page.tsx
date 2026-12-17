import type { Metadata } from "next";
import { LegalPage } from "@/components/page-hero";
import { business } from "@/config/business";

export const metadata: Metadata = {
  title: "Data Deletion Instructions",
  description: `How to delete your data from ${business.brandName}, including data received through WhatsApp and Meta ads.`,
};

export default function DataDeletionPage() {
  const b = business;
  const subject = encodeURIComponent("Data deletion request");
  return (
    <LegalPage title="Data Deletion Instructions" updated={b.policiesUpdated}>
      <p>
        You can ask {b.brandName} ({b.legalName}) to delete your personal data at any time, including data received through
        WhatsApp, Facebook or Instagram ads. We complete deletion within <strong>30 days</strong> and confirm it to you.
      </p>

      <h2>Option 1: Email us</h2>
      <ol>
        <li>
          Send an email to <a href={`mailto:${b.privacyEmail}?subject=${subject}`}>{b.privacyEmail}</a> with the subject
          &quot;Data deletion request&quot;.
        </li>
        <li>Include the WhatsApp number (or email) you used with us or with a shop that uses {b.brandName}, and the shop&apos;s name if you know it.</li>
        <li>We may reply to confirm the request really comes from you.</li>
        <li>We delete your data within 30 days and email you a confirmation.</li>
      </ol>

      <h2>Option 2: Message us on WhatsApp</h2>
      <p>
        Send &quot;DELETE MY DATA&quot; to {b.phone} on WhatsApp from the number you want deleted. We follow the same steps as above.
      </p>

      <h2>Option 3: Remove our app from Facebook</h2>
      <ol>
        <li>Open Facebook and go to <strong>Settings &amp; privacy → Settings</strong>.</li>
        <li>Open <strong>Business integrations</strong> (or <strong>Apps and websites</strong>).</li>
        <li>Find <strong>{b.brandName}</strong>, click <strong>Remove</strong>, and confirm.</li>
        <li>Then email <a href={`mailto:${b.privacyEmail}?subject=${subject}`}>{b.privacyEmail}</a> so we also delete what we have stored.</li>
      </ol>

      <h2>For businesses: disconnect your WhatsApp Business Account</h2>
      <p>If your shop connected its WhatsApp number to {b.brandName}, you can cut our access at any time:</p>
      <ol>
        <li>Open <strong>Meta Business Suite → Settings</strong> (business.facebook.com/settings).</li>
        <li>Go to <strong>Integrations → Connected apps</strong>, select <strong>{b.brandName}</strong>, and click <strong>Remove</strong>.</li>
        <li>
          Email <a href={`mailto:${b.privacyEmail}?subject=${subject}`}>{b.privacyEmail}</a> if you also want your shop&apos;s records
          deleted. You can ask for an export first.
        </li>
      </ol>
      <p>
        When access is removed, we delete your Meta access token and WhatsApp account IDs within 7 days, and your other shop data
        as described in our Privacy Policy. Your WhatsApp number, WhatsApp Business Account and chats stay yours in Meta&apos;s tools.
      </p>

      <h2>Stopping messages only</h2>
      <p>To stop receiving WhatsApp messages without deleting your data, reply <strong>STOP</strong> to any of our messages.</p>

      <h2>What we delete</h2>
      <ul>
        <li>Your name, phone number and lead details</li>
        <li>For businesses: Meta access tokens, WhatsApp account IDs and message templates stored by us</li>
        <li>WhatsApp messages and the ad information linked to them</li>
        <li>Call notes and reminders about you</li>
      </ul>
      <p>
        We may keep bills and records the law requires a shop to keep (for example for tax), and a minimal note that the deletion
        was done. Messages you exchanged on WhatsApp also stay on your own phone and the shop&apos;s phone, which we cannot control.
      </p>
      <p>
        Questions? Contact our Grievance Officer, {b.grievanceOfficer.name}, at{" "}
        <a href={`mailto:${b.grievanceOfficer.email}`}>{b.grievanceOfficer.email}</a>.
      </p>
    </LegalPage>
  );
}
