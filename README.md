# Sabal College Advising website (preview build)

Static marketing site plus a family/counselor portal front end. No build step.

## Run locally
    npx serve .        # or: python3 -m http.server 8080

## Deploy
Any static host works (Netlify, Vercel, Cloudflare Pages, GitHub Pages). Point the
host at this folder; there is no build command.

## Change the brand
Edit `window.BRAND` at the top of `assets/js/site.js` (header, footer and logo update
everywhere), then search-and-replace "Sabal" in the HTML <title> tags and page copy.

## Programs and prices
All program names, prices and inclusions live in `assets/js/packages.js`.

## What is still preview-only
- Forms (checklist, fit call, counselor application) show a confirmation but send nothing.
  Production: Kit form for the checklist, Calendly/Cal.com embed or HubSpot form for fit
  calls, and a HubSpot/Typeform form for counselor applications.
- Portal login uses sample accounts stored in `portal/portal.js` with no password check.
  Production plan:
  1. Supabase (Auth + Postgres) or Firebase. Magic-link email login for families,
     email + password + MFA for counselors.
  2. Create tables from `backend/schema.sql`; turn on row-level security so families
     only see their own household and counselors only their assigned families.
  3. Replace the sample arrays in `family.html` and `counselor.html` with queries.
  4. Keep student documents in restricted storage (Supabase Storage or Google Drive),
     never in the community.
- Payments: Stripe Checkout links per package (installments as Stripe subscriptions
  with a fixed number of payments).

## Coach compensation page (portal/partners.html)
The revenue-share content is AES-GCM encrypted in `portal/revshare.enc.json` and decrypted in the
browser with the partner password. To change it, edit the plaintext source (kept outside this repo)
and re-run `python3 tools/encrypt_page.py <source.html> '<password>' > portal/revshare.enc.json`.
Never commit the plaintext source.

## Forms
Set endpoints in `window.FORMS` in `assets/js/site.js` (newsletter, counselor, contact), e.g. Formspree
or Kit form URLs. Empty = preview confirmation only.
