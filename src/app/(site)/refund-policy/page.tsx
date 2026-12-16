import type { Metadata } from "next";
import { LegalPage } from "@/components/page-hero";
import { business } from "@/config/business";

export const metadata: Metadata = { title: "Refund & Cancellation Policy", description: `Refund and cancellation terms for ${business.brandName}.` };

export default function RefundPolicyPage() {
  const b = business;
  return (
    <LegalPage title="Refund & Cancellation Policy" updated={b.policiesUpdated}>
      <p>This policy applies to subscriptions and services bought from {b.legalName} ({b.brandName}).</p>
      <h2>1. Cancellation</h2>
      <ul>
        <li>You can cancel your subscription at any time by emailing <a href={`mailto:${b.supportEmail}`}>{b.supportEmail}</a> or from your account.</li>
        <li>Cancellation takes effect at the end of the current billing period. You keep access until then.</li>
        <li>There is no cancellation fee.</li>
      </ul>
      <h2>2. Refunds</h2>
      <ul>
        <li><strong>First subscription:</strong> if you cancel within 7 days of your first payment, we refund the subscription fee in full.</li>
        <li><strong>Renewals:</strong> renewal payments are not refundable once the new billing period starts, except where the law requires it.</li>
        <li><strong>Service failure:</strong> if the Service is unavailable for reasons within our control for more than 3 days in a row, we credit or refund the affected days on a pro-rata basis.</li>
        <li><strong>Setup and campaign management fees</strong> for work already done are not refundable.</li>
      </ul>
      <h2>3. Amounts we cannot refund</h2>
      <ul>
        <li>Meta advertising spend and WhatsApp message charges, which are paid to Meta, not to us.</li>
        <li>Government taxes already paid, except as allowed by GST rules.</li>
      </ul>
      <h2>4. How refunds are paid</h2>
      <p>Approved refunds are paid to the original payment method within 7 to 10 business days.</p>
      <h2>5. Contact</h2>
      <p>Email <a href={`mailto:${b.supportEmail}`}>{b.supportEmail}</a> or call {b.phone}, {b.businessHours}.</p>
    </LegalPage>
  );
}
