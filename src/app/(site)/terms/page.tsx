import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/page-hero";
import { business, formatAddress } from "@/config/business";

export const metadata: Metadata = { title: "Terms of Service", description: `Terms for using ${business.brandName}.` };

export default function TermsPage() {
  const b = business;
  return (
    <LegalPage title="Terms of Service" updated={b.policiesUpdated}>
      <p>
        These Terms of Service (&quot;Terms&quot;) are an agreement between you (&quot;Client&quot;, &quot;you&quot;) and{" "}
        <strong>{b.legalName}</strong> (&quot;{b.brandName}&quot;, &quot;we&quot;), Udyam Registration No. {b.udyamNumber},{" "}
        {formatAddress()}. They cover your use of {b.domain} and the {b.brandName} platform (the &quot;Service&quot;). By creating an
        account or using the Service, you agree to these Terms.
      </p>

      <h2>1. The Service</h2>
      <p>
        {b.brandName} is a shop ERP (billing, stock, customers, staff attendance, reminders and reports) with WhatsApp built in.
        It receives your customers&apos; WhatsApp messages through Meta&apos;s WhatsApp Business Platform, records which Facebook or
        Instagram ad each lead came from, and links leads to bills so you can see the billed amount against ad spend, cost per lead
        and cost per customer for each campaign. We may also run Meta ad campaigns for you if agreed in writing.
      </p>

      <h2>2. Accounts</h2>
      <ul>
        <li>We create Owner and Manager logins for your shop. You must be at least 18 and authorised to act for the business.</li>
        <li>Keep your login details secret. You are responsible for everything done through your account.</li>
        <li>Give us accurate information and keep it up to date.</li>
      </ul>

      <h2>3. Meta and WhatsApp</h2>
      <ul>
        <li>
          You connect your own WhatsApp Business number from Settings in {b.brandName}, through Meta&apos;s official signup window.
          We can help during setup. We never see or ask for your Facebook password. You remain the
          owner of that number, your WhatsApp Business Account and your data, and you can disconnect {b.brandName} at any time.
        </li>
        <li>
          When you connect through Meta&apos;s signup window, you authorise {b.brandName} to access your WhatsApp Business Account
          on your behalf to send and receive messages, manage message templates and read delivery statuses. We use this access
          only to provide the Service to you.
        </li>
        <li>
          You must follow the{" "}
          <a href="https://business.whatsapp.com/policy" target="_blank" rel="noreferrer">WhatsApp Business Messaging Policy</a>,{" "}
          <a href="https://www.whatsapp.com/legal/commerce-policy" target="_blank" rel="noreferrer">WhatsApp Commerce Policy</a>,{" "}
          <a href="https://www.whatsapp.com/legal/business-terms" target="_blank" rel="noreferrer">WhatsApp Business Terms of Service</a>,
          Meta&apos;s Advertising Standards and Lead Ads terms, and our <Link href="/acceptable-use">Acceptable Use &amp; Opt-in Policy</Link>.
        </li>
        <li>
          Meta charges for WhatsApp conversations and template messages at its published rates. These charges are billed by Meta to
          the payment method on your WhatsApp Business Account, unless we agree otherwise in writing.
        </li>
        <li>
          Meta may change, limit or suspend its products, message limits or your account. We are not responsible for Meta&apos;s
          decisions, but we will help you comply and recover where possible.
        </li>
      </ul>

      <h2>4. Your data</h2>
      <p>
        You own the leads, messages and business data you put into the Service (&quot;Client Data&quot;). You give us permission to
        process Client Data only to provide and improve the Service, as described in our <Link href="/privacy-policy">Privacy Policy</Link>.
        You are responsible for having a lawful basis, including valid opt-in, for the personal data you collect and the messages you send.
      </p>

      <h2>5. Fees and payment</h2>
      <ul>
        <li>Fees are as quoted in your plan or order form. The price shown is the price you pay us. Meta&apos;s message charges and your ad budget are separate. Fees are payable in advance unless agreed otherwise.</li>
        <li>Unpaid invoices more than 15 days overdue may lead to the Service being suspended after notice.</li>
        <li>Refunds follow our <Link href="/refund-policy">Refund &amp; Cancellation Policy</Link>.</li>
      </ul>

      <h2>6. Acceptable use</h2>
      <p>
        You must not use the Service to send spam or unsolicited messages, to message people who have not opted in or who have
        opted out, for illegal, misleading or harmful content, for products banned under the WhatsApp Commerce Policy, to break
        or probe the security of the Service, or to resell it without our written consent.
      </p>

      <h2>7. Availability and support</h2>
      <p>
        We aim to keep the Service available at all times, but it may be interrupted for maintenance or by events outside our
        control, including outages at Meta. Support is available {b.businessHours} at {b.supportEmail}.
      </p>

      <h2>8. Intellectual property</h2>
      <p>
        We own the Service, its software and its design. You receive a limited, non-exclusive, non-transferable right to use it
        while your subscription is active. WhatsApp, Facebook, Instagram and Meta are trademarks of Meta Platforms, Inc.
      </p>

      <h2>9. Termination</h2>
      <p>
        You may stop using the Service and close your account at any time. We may suspend or end your access if you break these
        Terms or Meta&apos;s policies, or if Meta requires it. After closure we delete Client Data as described in the Privacy Policy;
        you can ask for an export before then.
      </p>

      <h2>10. Disclaimers and limitation of liability</h2>
      <p>
        The Service is provided &quot;as is&quot;. We do not guarantee any number of leads, sales or advertising results. To the
        extent the law allows, our total liability for any claim is limited to the fees you paid us in the 3 months before the
        claim, and we are not liable for indirect or consequential losses, lost profits, or losses caused by Meta or other third parties.
      </p>

      <h2>11. Indemnity</h2>
      <p>You agree to compensate us for claims caused by your Client Data, your messages, or your breach of these Terms or Meta&apos;s policies.</p>

      <h2>12. Governing law</h2>
      <p>These Terms are governed by the laws of India. Courts at {b.address.city}, {b.address.state} have exclusive jurisdiction.</p>

      <h2>13. Changes</h2>
      <p>We may update these Terms. We will tell you about important changes at least 15 days in advance. Continuing to use the Service means you accept the updated Terms.</p>

      <h2>14. Contact</h2>
      <p>{b.legalName}, {formatAddress()} · <a href={`mailto:${b.supportEmail}`}>{b.supportEmail}</a> · {b.phone}</p>
    </LegalPage>
  );
}
