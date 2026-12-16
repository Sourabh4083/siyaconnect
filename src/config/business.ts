/**
 * ONE place for the company's legal details.
 *
 * Meta Business Verification compares these against your documents, so copy every
 * value EXACTLY as printed on your Udyam Registration Certificate (same spelling,
 * same punctuation, same address lines). The footer, Contact, About and every legal
 * page read from here, so you only change it once.
 *
 * Replace every "TODO" before you submit the site to Meta.
 */
export const business = {
  /** Brand shown in the header and marketing copy. */
  brandName: "SiyaConnect",
  /** "Name of Enterprise" exactly as on the Udyam certificate. */
  legalName: "SIYACONNECT",
  /** "Type of Organisation" on the certificate, e.g. Proprietary, Partnership, Private Limited Company. */
  organisationType: "Proprietary",
  /** Udyam Registration Number, e.g. UDYAM-XX-00-0000000. */
  udyamNumber: "UDYAM-CG-27-0015734",
  /** Leave empty ("") if you have no GSTIN; it is then hidden everywhere. */
  gstin: "",
  /** "Official address of Enterprise" on the certificate. */
  address: {
    line1: "No. 52",
    line2: "Kumda colony",
    city: "Bishrampur",
    state: "Chhattisgarh",
    pincode: "497226",
    country: "India",
  },
  /** A phone that answers during business hours (international format). */
  phone: "+91 7067761325",
  /** Use an address on your own domain, e.g. support@siyaconnect.in (Meta prefers domain email). */
  supportEmail: "sourabhprasad603@gmail.com",
  /** Contact for privacy / data requests (can be the same mailbox). */
  privacyEmail: "sourabhprasad603@gmail.com",
  /** Grievance Officer required by the IT Rules 2011 and the DPDP Act 2023. */
  grievanceOfficer: {
    name: "Sourabh Prasad",
    email: "sourabhprasad602@gmail.com",
  },
  businessHours: "Monday to Saturday, 10:00 AM to 7:00 PM IST",
  domain: "siyaconnect.in",
  siteUrl: "https://siyaconnect.in",
  /** Date shown as "Last updated" on the legal pages. Change it when you change a policy. */
  policiesUpdated: "17 December 2026",
} as const;

export function formatAddress(sep = ", ") {
  const a = business.address;
  return [a.line1, a.line2, a.city, `${a.state} ${a.pincode}`, a.country].filter(Boolean).join(sep);
}
