# SiyaConnect: siyaconnect.in

Company website for **SiyaConnect**: the shop ERP with WhatsApp built in
([salon_inventory](https://github.com/Sourabh4083/salon_inventory)). It presents the product and holds the pages Meta
checks during Business Verification and App Review.

It is a static website: no login, no database, no environment variables required.

## Pages

| Area | Paths |
|---|---|
| Product | `/`, `/features`, `/how-it-works`, `/pricing`, `/about`, `/contact` |
| Legal | `/privacy-policy`, `/terms`, `/data-deletion`, `/refund-policy`, `/acceptable-use` |

Company details (legal name, Udyam no., address, phone, emails) live in **one file: `src/config/business.ts`**.
Copy them exactly from your Udyam certificate.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Deploy (Vercel)

1. Push to GitHub → import the repo in Vercel (no settings needed).
2. Add the domain `siyaconnect.in` in Vercel → Domains and set the DNS records it shows.
3. Optional: set `META_DOMAIN_VERIFICATION` (from Meta Business Settings → Domains) and redeploy, to verify the domain with Meta.

See [docs/meta-setup.md](docs/meta-setup.md) for the Meta steps.

## Checks

```bash
npm run check   # lint + typecheck + build
```
