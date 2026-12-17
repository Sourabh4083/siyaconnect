import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/page-hero";
import { business, formatAddress } from "@/config/business";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${business.brandName} collects, uses, shares and protects personal data, including data from Meta and WhatsApp.`,
};

export default function PrivacyPolicyPage() {
  const b = business;
  return (
    <LegalPage title="Privacy Policy" updated={b.policiesUpdated}>
      <p>
        This Privacy Policy explains how <strong>{b.legalName}</strong> (&quot;{b.brandName}&quot;, &quot;we&quot;, &quot;us&quot;), registered
        in India under Udyam Registration No. {b.udyamNumber}, with its address at {formatAddress()}, collects, uses, shares and
        protects personal data when you visit {b.domain}, use the {b.brandName} app, or deal with a shop that uses
        {" "}{b.brandName} on WhatsApp.
      </p>
      <p>
        We follow the Digital Personal Data Protection Act, 2023 (&quot;DPDP Act&quot;), the Information Technology Act, 2000 and
        its rules, and the terms and policies of Meta Platforms, Inc. (&quot;Meta&quot;) for the WhatsApp Business Platform.
      </p>

      <h2>1. Who this policy covers and our role</h2>
      <ul>
        <li><strong>Our clients</strong>: shops (for example salons and hair studios) that use {b.brandName}, and their owners, managers and staff.</li>
        <li><strong>End customers</strong>: people who buy from those shops, respond to their Facebook or Instagram ads, or message them on WhatsApp.</li>
        <li><strong>Website visitors</strong>: anyone who visits {b.domain} or contacts us.</li>
      </ul>
      <p>
        For our clients&apos; end-customer data, the client decides why and how it is used (the client is the &quot;Data
        Fiduciary&quot;), and {b.brandName} processes it on the client&apos;s behalf (as a &quot;Data Processor&quot;). For data about
        our own clients, users and website visitors, {b.brandName} is the Data Fiduciary.
      </p>

      <h2>2. Data we collect</h2>
      <h3>2.1 Shop and account data</h3>
      <ul>
        <li>Login details of shop owners and managers: name, email address and password (stored only as an Argon2id hash).</li>
        <li>Business records the shop enters: products, stock, bills, payments, expenses, purchase orders and settings.</li>
        <li>Staff records: name, phone, designation, joining date, salary, attendance, advances, masked Aadhaar number and uploaded documents.</li>
        <li>Billing details for our subscription (invoices, GST details).</li>
      </ul>
      <h3>2.2 Customer data</h3>
      <ul>
        <li>Name and phone number, visits, bills, amounts paid or due, and notes the shop adds.</li>
        <li>How the customer first found the shop (for example WhatsApp ad, walk-in, JustDial or referral).</li>
        <li>Call results, follow-up dates and servicing or replacement reminders.</li>
      </ul>
      <h3>2.3 Data we receive from Meta (WhatsApp, Facebook and Instagram)</h3>
      <p>
        A shop connects its WhatsApp Business number to {b.brandName} by logging in with Facebook and approving access in
        Meta&apos;s own signup window (Meta &quot;Embedded Signup&quot;). We never see the shop&apos;s Facebook password. From this
        step we receive:
      </p>
      <ul>
        <li>The IDs of the shop&apos;s Meta business portfolio, WhatsApp Business Account and phone number, and the phone number&apos;s display name.</li>
        <li>
          An access token that lets {b.brandName} send and receive WhatsApp messages and manage message templates for that shop
          only. Tokens are stored encrypted on our servers, are never shown in the app, and are deleted when the shop disconnects.
        </li>
        <li>Message templates the shop creates, and delivery and read statuses for messages it sends.</li>
      </ul>
      <p>After a shop is connected, we receive the following about people who message it:</p>
      <ul>
        <li>The WhatsApp phone number and profile name of people who message the shop.</li>
        <li>The messages they send, message IDs and timestamps.</li>
        <li>
          For people who message from a Click-to-WhatsApp ad on Facebook or Instagram, the ad information Meta includes (ad ID,
          headline, link and click ID), so the shop knows which ad the customer came from.
        </li>
        <li>If the shop uses Meta lead-form ads, the answers the person submits (usually name, phone number and city).</li>
      </ul>
      <p>
        <strong>WhatsApp message text is deleted automatically after 90 days.</strong> We keep only the fact that a message
        arrived (date, channel and ad), so the shop can count leads without holding more personal data than it needs.
      </p>
      <h3>2.4 Website visitors</h3>
      <p>
        This website has no login and no contact form, and it does not use advertising or tracking cookies. Our hosting provider
        keeps standard server logs (such as IP address and browser type) for security. If you email, call or WhatsApp us, we
        use those details only to reply.
      </p>

      <h2>3. How we use data</h2>
      <ul>
        <li>To provide the service: billing, stock, staff records, customer history, the Calls page, reminders and reports.</li>
        <li>To show the shop incoming WhatsApp messages and let staff reply or send bills and reminders.</li>
        <li>To link a lead to a bill by phone number, so the shop can see customers and revenue per ad and lead source.</li>
        <li>To secure the platform, prevent fraud and spam, and fix problems.</li>
        <li>To reply to enquiries and provide support.</li>
        <li>To meet legal, tax and accounting obligations.</li>
      </ul>
      <p>
        <strong>We do not sell personal data.</strong> We do not use data received from Meta or WhatsApp to build profiles for
        advertising, to sell to data brokers, or for any purpose other than providing the service to the client who connected the
        account, as Meta&apos;s Platform Terms require.
      </p>

      <h2>4. Legal basis and consent</h2>
      <p>
        We process data on the basis of consent (for example, when a person submits a lead form that says they will be contacted
        on WhatsApp, or messages a business first), to perform our contract with clients, and for legal obligations. Clients are
        responsible for obtaining valid opt-in before sending WhatsApp messages; see our{" "}
        <Link href="/acceptable-use">Acceptable Use &amp; Opt-in Policy</Link>. Anyone can withdraw consent at any time by replying
        &quot;STOP&quot; on WhatsApp or by contacting us.
      </p>

      <h2>5. How we share data</h2>
      <ul>
        <li><strong>The client</strong> whose ad, form or WhatsApp number you interacted with.</li>
        <li><strong>Meta</strong>: messages are sent through Meta&apos;s WhatsApp Cloud API and handled under Meta&apos;s own terms and privacy policy.</li>
        <li><strong>Service providers</strong> that host or run our platform under contract, for example cloud hosting (Vercel) and managed database providers. They may process data only on our instructions.</li>
        <li><strong>Authorities</strong>, when required by law or to protect rights, safety and security.</li>
      </ul>
      <p>Some providers may store data outside India. When that happens, we use providers with strong security and contractual safeguards, as permitted under the DPDP Act.</p>

      <h2>6. Data retention</h2>
      <table>
        <thead><tr><th>Data</th><th>How long we keep it</th></tr></thead>
        <tbody>
          <tr><td>WhatsApp message text</td><td>90 days, then deleted automatically</td></tr>
          <tr><td>Meta access tokens and WhatsApp account IDs</td><td>Until the shop disconnects {b.brandName} or closes its account, then deleted within 7 days</td></tr>
          <tr><td>Customer, lead and reminder records</td><td>While the shop&apos;s account is active, then deleted within 90 days of account closure, or sooner on request</td></tr>
          <tr><td>Staff records and documents</td><td>While the shop&apos;s account is active, or until the shop deletes them</td></tr>
          <tr><td>Emails and messages to us</td><td>Up to 2 years</td></tr>
          <tr><td>Invoices and tax records</td><td>As required by Indian tax law (generally 8 years)</td></tr>
        </tbody>
      </table>

      <h2>7. Security</h2>
      <p>
        All traffic uses HTTPS. Passwords are hashed with Argon2id, messages from Meta are checked with Meta&apos;s cryptographic
        signature, access is limited by role (managers cannot see cost prices, salaries or staff documents), and important actions
        are written to an audit log. No
        method is 100% secure. If a personal-data breach occurs, we will inform affected clients, the Data Protection Board of
        India and, where required, affected people, as the law requires.
      </p>

      <h2>8. Your rights</h2>
      <p>Under the DPDP Act you may:</p>
      <ul>
        <li>ask for a summary of the personal data we hold about you and how it is processed;</li>
        <li>ask us to correct, complete or update it;</li>
        <li>ask us to erase it (see <Link href="/data-deletion">Data Deletion</Link>);</li>
        <li>withdraw consent;</li>
        <li>nominate another person to exercise your rights if you die or become incapacitated; and</li>
        <li>raise a grievance with us and, if you are not satisfied, with the Data Protection Board of India.</li>
      </ul>
      <p>
        If your data came from a business that uses {b.brandName}, you may also contact that business directly. We will forward
        your request and help them answer it.
      </p>

      <h2>9. Data deletion</h2>
      <p>
        You can ask us to delete your data at any time by email or WhatsApp. Instructions are on our{" "}
        <Link href="/data-deletion">Data Deletion page</Link>. Requests are completed within 30 days.
      </p>

      <h2>10. Children</h2>
      <p>Our service is meant for businesses and adults. We do not knowingly process data of children under 18. If you think a child has given us data, contact us and we will delete it.</p>

      <h2>11. Changes to this policy</h2>
      <p>We may update this policy. The &quot;Last updated&quot; date above shows the latest version, and we will tell clients about important changes by email.</p>

      <h2>12. Contact and Grievance Officer</h2>
      <p>
        <strong>{b.legalName}</strong><br />
        {formatAddress()}<br />
        Email: <a href={`mailto:${b.privacyEmail}`}>{b.privacyEmail}</a> · Phone: {b.phone}
      </p>
      <p>
        <strong>Grievance Officer:</strong> {b.grievanceOfficer.name}, <a href={`mailto:${b.grievanceOfficer.email}`}>{b.grievanceOfficer.email}</a>.
        We acknowledge grievances within 48 hours and resolve them within 30 days.
      </p>
    </LegalPage>
  );
}
