import type { Metadata } from "next";
import { LegalPage } from "@/components/page-hero";
import { business } from "@/config/business";

export const metadata: Metadata = {
  title: "Acceptable Use & WhatsApp Opt-in Policy",
  description: `Rules every ${business.brandName} client follows when messaging customers on WhatsApp.`,
};

export default function AcceptableUsePage() {
  const b = business;
  return (
    <LegalPage title="Acceptable Use & WhatsApp Opt-in Policy" updated={b.policiesUpdated}>
      <p>
        {b.brandName} is built on the WhatsApp Business Platform. Every client must follow this policy together with the{" "}
        <a href="https://business.whatsapp.com/policy" target="_blank" rel="noreferrer">WhatsApp Business Messaging Policy</a> and the{" "}
        <a href="https://www.whatsapp.com/legal/commerce-policy" target="_blank" rel="noreferrer">WhatsApp Commerce Policy</a>.
        We may suspend accounts that break these rules.
      </p>
      <h2>1. Opt-in is required</h2>
      <ul>
        <li>Only message people who have given their WhatsApp number to you and agreed to receive messages from your business on WhatsApp.</li>
        <li>
          In Meta Lead Ads forms, say clearly that the person will be contacted on WhatsApp, for example: <em>&quot;By submitting, you
          agree that [Business name] may contact you on WhatsApp about your enquiry.&quot;</em>
        </li>
        <li>A person who messages your business first has opted in to replies about that conversation.</li>
        <li>Keep a record of when and how each person opted in. {b.brandName} records the first contact, its source and the ad for each customer.</li>
      </ul>
      <h2>2. Opt-out is always respected</h2>
      <ul>
        <li>Anyone can stop messages by replying STOP or by asking your business. Your staff must not message them again.</li>
        <li>Marketing templates should include an easy way to opt out.</li>
      </ul>
      <h2>3. Message content</h2>
      <ul>
        <li>Use Meta-approved templates to start conversations outside the 24-hour customer service window.</li>
        <li>Messages must be relevant to what the person asked about, honest and not misleading.</li>
        <li>No spam, bulk messaging to purchased or scraped lists, or messages to random numbers.</li>
        <li>No content or products banned by the WhatsApp Commerce Policy, such as weapons, drugs, adult content, gambling, or fake documents.</li>
        <li>Do not ask for sensitive data such as full card numbers, bank passwords or government ID numbers over WhatsApp.</li>
      </ul>
      <h2>4. Quality</h2>
      <p>
        Watch your WhatsApp quality rating. If people block or report your messages, Meta may lower your message limits. We may pause
        campaigns that harm the quality of your number.
      </p>
      <h2>5. Reporting abuse</h2>
      <p>To report misuse of {b.brandName}, email <a href={`mailto:${b.supportEmail}`}>{b.supportEmail}</a>.</p>
    </LegalPage>
  );
}
