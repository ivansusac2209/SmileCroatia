# SmileCroatia — Cookie and Similar Technologies Notice (working draft)

> **DRAFT — NOT FOR PUBLICATION UNTIL THE LIVE SITE IS AUDITED.** A source-code review is not enough to establish which cookies, pixels, scripts, CDN services or browser storage are active in production.

## 1. Operator

**[FULL LEGAL NAME, ADDRESS, PRIVACY EMAIL]** operates https://smilecroatia.net.

## 2. What are cookies and similar technologies?

Cookies are small files stored by a browser. Similar technologies can include local storage, session storage, pixels, SDKs, tags and embedded third-party content.

## 3. Technologies currently identified in the repository review

The reviewed inquiry flow uses in-memory application state for the current form and does not intentionally persist the active inquiry details to browser storage. The application startup code removes two legacy session-storage keys used by earlier versions of the form.

This code review does **not** establish the live production cookie inventory. Cloudflare services, hosting configuration, embedded maps/videos, analytics, advertising, chat, booking tools and third-party scripts must be inspected in a real browser.

## 4. Categories and consent

Before publication, list every technology by name, provider, purpose, duration, first/third-party status and data recipient.

| Category | Examples | Consent treatment |
|---|---|---|
| Strictly necessary | Security, load balancing, requested service functionality | Explain use; consent treatment depends on exact technology and law |
| Preferences | Language or saved preferences | Obtain consent where required |
| Analytics | Audience measurement and performance analytics | Do not activate before valid consent where required |
| Marketing | Advertising pixels, retargeting and cross-site tracking | Do not activate before valid consent where required |

No non-essential cookie, pixel or similar tracker should be activated before the legally required consent has been obtained. Consent must be freely given, specific, informed and withdrawable. Rejecting non-essential technologies must be as accessible as accepting them where required.

## 5. Cookie preference controls

**[IMPLEMENT A CONSENT MANAGEMENT PLATFORM ONLY AFTER THE LIVE INVENTORY IS COMPLETE.]** Provide:
- a first-layer choice to accept, reject or customise non-essential technologies;
- granular choices by purpose;
- a persistent way to reopen preferences;
- records of consent where required; and
- blocking of non-essential scripts until consent.

## 6. Changes and contact

Cookie Notice version **[VERSION]**, effective **[DATE]**. Questions: **[PRIVACY EMAIL]**.

## Publication checklist

- [ ] Inspect live site in a clean browser session, logged out and from relevant regions.
- [ ] Inventory cookies, local/session storage, requests, tags, embedded content and third-party domains.
- [ ] Record cookie names, provider, purpose, duration and transfer locations.
- [ ] Verify consent blocks non-essential scripts before choice.
- [ ] Verify reject and withdraw work as reliably as accept.
- [ ] Counsel/privacy review and publish updated notice.
