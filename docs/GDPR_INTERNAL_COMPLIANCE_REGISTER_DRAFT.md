# SmileCroatia — GDPR Internal Compliance Register (working draft)

> **INTERNAL WORKING DOCUMENT — NOT A PUBLIC PRIVACY NOTICE.** This register is incomplete until verified against actual contracts, systems, vendors, business practices and production traffic. The controller must maintain accurate records and be able to demonstrate compliance.

## A. Processing activity register

| Activity | Data | Purpose | Proposed Article 6 basis | Recipients/processors | Retention | Status |
|---|---|---|---|---|---|---|
| Website inquiry | Name, email, phone, country, contact preference, travel preferences | Respond to a requested inquiry and coordinate next steps | **[COUNSEL/OWNER TO CONFIRM: steps at request of individual / legitimate interests as applicable]** | Cloudflare Worker, Resend, business mailbox provider | **[SET PERIOD]** | Partially known from code |
| Website security/logging | **[VERIFY exact IP/log/device data]** | Security, abuse prevention, service operation | **[CONFIRM]** | Cloudflare/hosting and other providers | **[CONFIRM]** | Unverified |
| Customer coordination | **[LIST data fields]** | **[PURPOSE]** | **[CONFIRM]** | **[CLINICS/TRAVEL PROVIDERS/CRM]** | **[CONFIRM]** | Not mapped |
| Marketing | **[ONLY IF ACTUALLY USED]** | Marketing communications/measurement | **[CONFIRM separate basis and consent rules]** | **[PLATFORMS]** | **[CONFIRM]** | Do not activate until reviewed |
| Clinical records | Not accepted by current public form | No website collection via current inquiry workflow | Not applicable to current form | Secure clinical portal not selected | Not applicable | Disabled / future design only |

## B. Roles and responsibilities

For every recipient, classify it factually as:
- processor acting only on documented instructions;
- independent controller deciding its own purposes and means; or
- joint controller where purposes and means are jointly determined.

Do not label every clinic or supplier a processor by default. Where a processor is appointed, execute an Article 28 GDPR agreement. Where joint controllership applies, document an Article 26 arrangement and communicate its essence to individuals.

## C. Vendor and transfer register

| Vendor / recipient | Function | Data | Hosting/access countries | DPA | Transfer mechanism | Review |
|---|---|---|---|---|---|---|
| Cloudflare | Website/CDN/Worker/security — exact products to confirm | Inquiry payload and technical/security data as configured | **[VERIFY account settings and access locations]** | **[VERIFY]** | **[VERIFY]** | Open |
| Resend | Inquiry notification and receipt email | Contact and travel inquiry; email addresses | **[VERIFY service region, subprocessors and access]** | **[VERIFY]** | **[VERIFY]** | Open |
| Mailbox provider | Business inbox | Inquiry emails | **[VERIFY]** | **[VERIFY]** | **[VERIFY]** | Open |
| Clinics | Clinical assessment/treatment and possible appointment coordination | **[MAP exact data and recipient]** | **[VERIFY]** | Role-specific | **[VERIFY]** | Open |
| Accommodation/transfer suppliers | Travel arrangements if shared | **[MAP minimum data]** | **[VERIFY]** | Role-specific | **[VERIFY]** | Open |

For transfers outside the EEA, identify the destination, applicable adequacy decision or other Chapter V mechanism, and any required transfer impact assessment/supplementary measures. Do not assume that a vendor's EU website or a .net domain means data stays in the EEA.

## D. Retention schedule — owner must set actual periods

| Record | Proposed trigger | Retention period | Deletion method | Owner |
|---|---|---|---|---|
| Unconverted inquiry | Last meaningful contact | **[SET]** | Delete email/CRM copies subject to legal holds | **[OWNER]** |
| Customer/contract records | Contract completion | **[SET after tax/consumer-law review]** | Controlled archive/deletion | **[OWNER]** |
| Security logs | Log creation | **[SET with provider configuration]** | Provider expiry/deletion | **[OWNER]** |
| Marketing consent records | Consent/change | **[SET]** | Controlled deletion/retention | **[OWNER]** |
| Backups | Backup creation | **[SET]** | Expiry/secure overwrite | **[OWNER]** |

## E. Data subject request procedure

1. Receive the request at **[PRIVACY EMAIL/POSTAL ADDRESS]**.
2. Log date, request type, identity verification steps and statutory deadline.
3. Verify identity proportionately; do not collect excessive ID data.
4. Identify all relevant systems, mailbox copies, processors and recipients.
5. Assess applicable rights, exceptions and legal retention duties.
6. Respond within the applicable GDPR deadline; record any lawful extension and reason.
7. Notify recipients of rectification, erasure or restriction where required.
8. Retain a minimal audit record of the request and response.

## F. Personal data breach procedure

1. Staff report suspected incidents immediately to **[INCIDENT OWNER/CONTACT]**.
2. Contain the incident and preserve evidence.
3. Establish facts, categories, approximate number of people/records and likely consequences.
4. Assess risk to individuals and document the assessment.
5. Where required, notify the competent supervisory authority without undue delay and, where feasible, within 72 hours after becoming aware.
6. Where required, communicate high-risk breaches to affected individuals without undue delay.
7. Document all breaches, including those not notified, and remedial steps.
8. Review vendor notice obligations, evidence preservation and lessons learned.

## G. DPIA / special-category data gate

The public inquiry form must not collect health data. If the business later processes dental records, diagnoses, X-rays, photographs or other health data, stop and complete a documented assessment before collection. Determine controller roles, Article 6 basis, Article 9 condition, necessity/proportionality, risks, security, recipients, retention and transfer safeguards. Assess whether a Data Protection Impact Assessment is legally required. Do not launch a clinical upload portal until the assessment and contracts are approved.

## H. Website tracking and consent

- [ ] Inventory all live cookies, pixels, SDKs, scripts, embedded media, analytics and tag-manager integrations.
- [ ] Block non-essential tracking before valid consent where required.
- [ ] Implement accept/reject/customise controls and withdrawal.
- [ ] Maintain consent evidence and vendor settings.
- [ ] Re-audit after every website or marketing integration.

## I. Accountability evidence

Maintain current copies of:
- [ ] Privacy Notice and Cookie Notice versions.
- [ ] Records of processing activities.
- [ ] Vendor DPAs, subprocessor lists and transfer documents.
- [ ] Legitimate-interest assessments where relied upon.
- [ ] Consent wording and records where relied upon.
- [ ] Retention/deletion schedule and evidence.
- [ ] Security/access-control policy and staff training.
- [ ] Incident and data-subject-request logs.
- [ ] DPIA and risk assessments where required.
- [ ] Clinic and supplier role assessments and agreements.
