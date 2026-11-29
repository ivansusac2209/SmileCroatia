# SmileCroatia — privacy notice working draft

> **DRAFT — NOT READY TO PUBLISH.** This working document reflects the revised website form only. It contains required owner/legal-review items and is not a complete privacy notice or a statement of legal compliance. Do not remove this banner or publish this notice until every bracketed item and legal basis has been checked by the business and qualified counsel.

## 1. Who is responsible for your information?

The controller is **[INSERT FULL LEGAL BUSINESS NAME]**, registered at **[INSERT REGISTERED ADDRESS, COUNTRY]**.

Privacy contact: **[INSERT BUSINESS PRIVACY EMAIL]**.  
General contact: **[INSERT PUBLIC BUSINESS CONTACT DETAILS]**.

Confirm whether any partner clinic acts as an independent controller, joint controller or processor for each activity. This notice must distinguish SmileCroatia's coordination activities from the clinic's clinical records and care.

## 2. What information does this website form collect?

The revised public inquiry form collects only:
- name;
- email address;
- phone number;
- country of residence;
- preferred contact method;
- preferred arrival and departure dates;
- number of travelers; and
- accommodation preference.

The form does not accept file uploads, X-rays, DICOM files, dental photographs, treatment plans, diagnoses, medical history or other clinical information. Visitors are instructed not to send clinical records by email.

The website may also process basic technical/security information in server logs. **[CONFIRM EXACT LOG DATA, PROVIDER AND RETENTION.]**

## 3. Why do we use the information?

We use form information to respond to a request and, where requested, discuss or prepare travel-planning information. **[COUNSEL/OWNER: CONFIRM THE PRECISE PURPOSES AND GDPR ARTICLE 6 LEGAL BASIS FOR EACH PURPOSE.]**

Do not add marketing use to this list unless a separate, valid process and required consent/opt-out controls have been implemented.

## 4. Who receives the information?

The current inquiry workflow sends submitted contact and travel-planning details from the website's Cloudflare Worker to the configured SmileCroatia business inbox using Resend. After the business notification is accepted by Resend, the Worker also attempts to send an automatic receipt confirmation to the email address supplied in the website form. This automatic reply is sent only for website form submissions; it is not an auto-responder for ordinary messages sent directly to the business inbox.

**[CONFIRM THE EXACT CLOUDFLARE/RESEND SERVICES, ACCOUNT SETTINGS, SUBPROCESSORS, MAILBOX PROVIDER, ACCESS PERSONNEL, DATA LOCATIONS, RETENTION AND DPAs.]**

No clinical record is intended to be sent through this website form or attached to the notification email.

**[LIST EACH PARTNER CLINIC OR OTHER RECIPIENT, ITS ROLE, THE DATA IT RECEIVES AND THE PURPOSE. Do not use a blanket statement if the clinics are independent controllers.]**

## 5. International transfers

**[MAP ALL ACCESS, STORAGE AND TRANSFERS OUTSIDE THE EEA, INCLUDING US-BASED MAILBOX ACCESS. IDENTIFY THE LEGAL TRANSFER MECHANISM, SUCH AS AN ADEQUACY DECISION OR APPROPRIATE SAFEGUARDS WHERE APPLICABLE, AND HOW A COPY CAN BE OBTAINED.]**

Do not assume that choosing an EU business or website domain means all data remains in the EEA.

## 6. How long is information kept?

Form details are held in the website application's in-memory state while the visitor moves between the inquiry steps. They are not intentionally written to browser storage. Refreshing or closing the page resets the in-progress form, and the form state is cleared after successful submission.

On app startup, the previous form versions' legacy session-storage keys are removed; their old free-text and health-related fields are not migrated.

The inquiry email and any copies in mailboxes, provider systems, logs and backups may remain after submission.

**[OWNER: SET AND DOCUMENT A SPECIFIC RETENTION PERIOD FOR UNSUCCESSFUL INQUIRIES, EMAILS, ACCEPTED CUSTOMER RECORDS, LOGS AND BACKUPS. Explain deletion/archiving rules.]**

## 7. Your rights

Subject to the applicable law and its conditions, you may have rights to request access, correction, deletion, restriction, objection or portability, and to withdraw consent where processing is based on consent. You may also have the right to complain to a competent supervisory authority.

**[INSERT THE VERIFIED CONTACT AND REQUEST PROCESS, ID-VERIFICATION APPROACH, RESPONSE OWNER AND RELEVANT SUPERVISORY AUTHORITY.]**

## 8. Cookies and similar technologies

The repository code review did not identify a configured analytics or advertising pixel in the inspected source. The site uses in-memory application state for the inquiry steps; it does not intentionally persist the current inquiry form to browser storage.

**[VERIFY THE LIVE PRODUCTION SITE, TAG MANAGER, CDN, embedded content, server logs and browser storage. Update this section and deploy a consent manager before enabling non-essential tracking where required.]**

## 9. Children

**[CONFIRM WHETHER THE service is directed to or accepts inquiries about minors. Define the applicable age and parent/guardian process with counsel. Do not collect children's clinical information through this website.]**

## 10. Security and changes

The inquiry endpoint is restricted to same-origin JSON requests, rejects unexpected fields, bounds request size and escapes user-supplied values in notification emails. These measures are not a guarantee that every aspect of the website, vendors or business operations is secure or legally compliant.

**[DOCUMENT ORGANIZATIONAL AND VENDOR SECURITY CONTROLS, INCIDENT/BREACH PROCESS, MFA, STAFF ACCESS, BACKUP AND DELETION PRACTICES.]**

We may update this notice as the website and services change. **[ADD EFFECTIVE DATE, CHANGE-NOTICE PROCESS AND VERSIONING.]**

---

## Publication gate

This notice must not be treated as complete until all bracketed items are resolved, facts are verified against contracts and production configuration, and the final wording is reviewed by counsel familiar with EU GDPR and the US jurisdictions actually targeted. See `docs/PHASE_1_PRIVACY_AND_LEGAL_INPUT.md`.
