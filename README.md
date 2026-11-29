# SmileCroatia

Vue 3 + Vite dental tourism website. The contact flow submits contact and travel-planning inquiries through a same-origin Cloudflare Worker and Resend.

## Run locally

```bash
npm install
npm run dev
npm run typecheck
npm run build
npm run preview
```

## Inquiry email setup (Cloudflare Worker + Resend)

The browser sends a JSON inquiry to the same-origin `/api/inquiry` Worker endpoint. The Worker validates the request, sends a notification to the business inbox using the Resend API, and attempts a separate automatic receipt confirmation to the email address submitted through the website form. The automatic confirmation is not sent for ordinary emails sent directly to the business inbox. The Resend API key is used server-side only and must never be exposed through a `VITE_*` variable or committed to Git.

### Production setup

1. Create a Resend account at https://resend.com/.
2. Add and verify a domain you control in Resend. Use a sender address on that verified domain.
3. In Cloudflare Dashboard, open **Workers & Pages → smilecroatia → Settings → Variables and Secrets**. Add:
   - **Secret** `RESEND_API_KEY`: the Resend API key.
   - **Variable** `RESEND_FROM_EMAIL`: a sender address on the verified domain.
   - **Variable** `RESEND_TO_EMAIL`: the business inbox that receives inquiries.
4. Save and redeploy the Worker.
5. Submit a test inquiry and verify the message appears in the intended inbox and in Resend email logs.

A successful browser response means Resend accepted the email request; it does not guarantee final inbox delivery.

## Contact form data scope

The public form accepts contact and travel-planning information only: name, email, phone, country, preferred contact method, preferred travel dates, number of travelers and accommodation preference.

**The form and Worker do not accept clinical records or health information.** File attachments, dental-needs free text and open-ended messages were removed from this flow. Do not ask patients to email X-rays, DICOM files, photographs of teeth, diagnoses, medical history or treatment plans. A separate secure document portal must be selected, assessed, configured and covered by appropriate privacy agreements before clinical information is collected or shared.

Form details remain in in-memory application state only while the visitor moves between the inquiry steps. They are not written to browser storage and are cleared after successful submission; refreshing the page resets the form. On app startup, legacy session-storage keys from older form versions are removed, including the previous free-text/health-related fields.

## Security notes

- The inquiry endpoint accepts same-origin JSON POST requests only.
- Request size and field lengths are bounded; unexpected fields are rejected.
- User-supplied values are escaped before being placed in the notification email.
- API responses and static asset responses receive baseline browser security headers.
- Before paid traffic or broad promotion, configure Cloudflare rate limiting and an appropriate bot challenge (for example, Turnstile) and test them in production.
- Keep all provider secrets in Cloudflare secrets; do not commit them.

## Domain and SEO

The repository's public website URL was supplied as `https://smilecroatia.net/`. The canonical URL, robots sitemap declaration, sitemap URLs, Open Graph URLs and dynamic route canonicals should all use that host. Confirm that the Cloudflare zone and DNS redirect any alternate host (including `.com` and `www`, if configured) to the selected canonical host.

## Privacy and legal readiness

The website still requires a completed, reviewed public privacy notice and terms appropriate to the actual business model before it is promoted to new markets. See:

- `docs/PHASE_1_PRIVACY_AND_LEGAL_INPUT.md`
- `docs/PRIVACY_NOTICE_DRAFT.md`

These drafts deliberately contain owner/legal-review items and must not be treated as a completed legal policy. Confirm the controller's legal identity, purposes and legal bases, retention periods, processors, transfer mechanisms, clinic-sharing arrangements, cookie/tracking inventory and applicable US state-law scope with qualified counsel.

No non-essential analytics or advertising pixel should be added until the applicable consent and privacy requirements have been implemented.
