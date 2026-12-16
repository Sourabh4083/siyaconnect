# Meta setup guide

You do these steps yourself in your Meta accounts. This website gives you every URL Meta asks for.

## Step 0: Fill your business details

Open `src/config/business.ts` and replace every `TODO` with the values **exactly as printed on your Udyam
Registration Certificate**: Name of Enterprise, Type of Organisation, Udyam number, official address. Add a
phone that answers and a grievance officer name. Create the mailboxes the site shows (`support@`, `privacy@`,
`grievance@siyaconnect.in`) or change them in the same file. Deploy the site.

## Step 1: Business Verification (takes 2–14 days)

1. **business.facebook.com** → business portfolio named exactly like your Udyam "Name of Enterprise".
2. **Settings → Business info**: same legal name, address, phone, and website `https://siyaconnect.in`.
3. **Settings → Brand safety → Domains → Add** `siyaconnect.in` → **Meta-tag verification** → copy the `content="…"` value
   → put it in Vercel as `META_DOMAIN_VERIFICATION` → redeploy → click **Verify**. (Or use the DNS TXT option.)
4. **Settings → Security Center → Start verification** → upload the **Udyam Registration Certificate**
   (plus a utility bill, bank statement or GST certificate in the business name if asked).

## Step 2: URLs for your Meta app (App settings → Basic)

| Field | Value |
|---|---|
| App domains | `siyaconnect.in` |
| Privacy Policy URL | `https://siyaconnect.in/privacy-policy` |
| Terms of Service URL | `https://siyaconnect.in/terms` |
| User data deletion → Data deletion instructions URL | `https://siyaconnect.in/data-deletion` |
| Website | `https://siyaconnect.in` |
| Contact email | support@siyaconnect.in |

## Note on becoming a Tech Provider

Meta's Tech Provider programme also needs a working **Embedded Signup** (the "Continue with Facebook" button that lets
a shop connect its own WhatsApp number) and App Review screencasts of it. This website no longer contains that, because
it has no login or database. When you're ready, add Embedded Signup to the ERP app (salon_inventory), where shops already
log in and messages are already stored. The earlier version of this site with Embedded Signup was kept as a backup copy.
