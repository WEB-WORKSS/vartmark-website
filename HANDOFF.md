# Vartmark: handoff notes

What was built, what it rests on, and what to confirm before the site goes live. Written 19 December 2026.

## Facts to fill in

All in `src/config.json`; the site leaves anything blank off rather than inventing it.

| Field | Status |
|---|---|
| **Team** | Danjuma Muhammad, **CEO** (as you gave it on 20 Dec 2026, not "Founder"). Shown on the home page, About (`#team`) and the footer ("Led by Danjuma Muhammad, CEO."); the structured data lists Danjuma Muhammad as an employee with the job title CEO, not as a founder. Add a LinkedIn URL, photo or short bio in `src/config.json` if wanted. |
| Legal name, registration country | Blank. Terms has no governing-law clause until the country is set. |
| Address | Blank. |
| Company LinkedIn | Blank. The concept says `linkedin.com/company/vartmark` could not be verified. |
| Form endpoint | Blank, so the contact form opens a pre-filled email to `danjuma@vartmark.top`. `infra/contact-form/` has an optional Lambda + SES handler. |

## Name and domain

| Item | Status |
|---|---|
| **Name** | **Vartmark**, as you confirmed on 20 Dec 2026. The concept document spells it "Vatmark" throughout; the site uses Vartmark everywhere. |
| **Domain** | `vartmark.top`, in your Spaceship account (registered 17 Dec 2026; auto-renew **off**, expires 17 Dec 2027). It has no web records yet, so the address does not open a site until it is connected to a host such as Vercel. The site uses `vartmark.top`. |
| **Business email** | `danjuma@vartmark.top`, chosen by you on 20 Dec 2026. Not set up yet: create the mailbox (or forwarding) on `vartmark.top` before using it on forms or the AWS application. |
| Name conflict | The concept's check was for "Vatmark" and found no company by that name; the closest VAT-sector names were VAT IT and Vatglobal. "Vartmark" has **not** been checked. Run a web and CAC name search before registering the company. |

## Positioning choices made on the site

- **The buyer's side only.** The site says plainly that Vartmark doesn't issue or transmit invoices, file returns, or connect to the NRS platform today, and sits beside a company's e-invoicing provider and accounting software.
- **Not tax advice.** Every page that describes checks says the claim decision stays with the customer and its adviser. The demo lets the user choose whether an invoice with no IRN counts as "at risk" or "to review", because how to treat paper and PDF invoices during the switch is an adviser's question.
- **No named competitors.** The comparison table compares ways of working (spreadsheet, accounting software, sending-side e-invoicing provider). The concept's competitor research (DigiTax, Doftwerks, Zoho Books) isn't on the site.

## Industry facts: used and not used

Checked on 19 December 2026.

**Used:**

| Fact | Source | Note |
|---|---|---|
| Medium taxpayers (₦1bn–₦5bn) go live 1 July 2026; enforcement January–March 2027, after a review in October–November 2026. Taxpayers under ₦1bn go live 1 July 2027; enforcement January–March 2028. Large taxpayers started November 2025. | KPMG TaxNewsFlash, 18 Feb 2026, reporting the NRS timeline | Opened and read. It is a February 2026 snapshot; check the NRS for any later change before launch. |
| B2B, B2G and B2C are in scope; B2B and B2G invoices are cleared and receive an IRN and a cryptographic stamp. | EY tax alert, 20 May 2025 | Opened and read. Its own pilot dates are out of date. |
| Non-compliant invoices risk the loss of input-VAT credit. | EY tax alert, 20 May 2025 | The sentence sits in EY's section on the **tax reform bills then proposed**. The site says so ("writing about the tax reforms then before parliament"). Confirm the enacted rule with an adviser. |
| Finance professionals in smaller companies are expected to close the e-invoicing skills gap themselves. | ACCA Accountancy Business, Feb 2026 | Opened and read. The article gives no figures. |
| VAT at 7.5% | Standard Nigerian VAT rate | Used for the demo's arithmetic check. Confirm the rate has not changed. |

**Left out**, because the source could not be opened:

- **39,654,385 MSMEs, 1,240,965 small or medium (Guardian)**: the page refused automated access.
- **65% of 557 MSMEs named VAT as their main tax (PwC survey)**: the PDF refused automated access.
- **NITDA e-invoicing guideline**: the site would not load. That means the site does **not** state who must be accredited or how long e-invoices must be archived. It only says both are still to be checked. Read the guideline before pilots.
- **Forvis Mazars schedule**: the link returned "not found". The KPMG page covers the same dates.
- **TechCabal explainer, Techpoint and BusinessDay competitor articles**: not needed, or would not load.

## Prices

None set. The pricing page shows:
- a monthly price by supplier invoices checked, for finance teams;
- a monthly price by invoices checked across clients, for accounting firms;
- accounting-software links, marked Roadmap;
- pilot partners.

All are marked "Not set". The concept calls pricing untested and says the first step is interviewing finance teams.

## AWS

Eleven services, all marked **Proposed**. The first six come from the concept: Textract, Bedrock, Lambda, S3, DynamoDB and API Gateway. To complete the picture I added SES (inbound invoices only), Step Functions, Cognito, KMS, and CloudWatch with CloudTrail.

The diagram shows IRN confirmation through an accredited provider as a dashed, future link. The AWS Region is not chosen.

## Open risks the site names

These all come from the concept:
- Buyer-side demand is unproven.
- IRN confirmation, and whether a checking tool needs accreditation, must be checked against the NRS and NITDA guidelines.
- Data protection and e-invoice archiving rules apply.
- Deadlines may move.
- Reading photos of paper invoices needs testing on real Nigerian invoices.

## What the demo contains

**Setting:** a fictional medium taxpayer, Coastline Distributors (Ikeja, Lagos, ₦3.2bn turnover), with twelve November 2026 invoices from seven fictional suppliers. September and October are pre-set as filed months.

**Starting state:**

| Status | Invoices |
|---|---|
| Safe to claim (₦975,000) | I01, I02, I11, I12 |
| At risk (₦1,155,550) | I03 and I07 (PDF, no IRN); I04 (photo, no IRN, buyer TIN missing); I05 (VAT is 8% of net); I06 (supplier TIN digits swapped); I09 (duplicate of I02) |
| To review (₦232,500) | I08 (IRN but no stamp); I10 (total doesn't add up) |

**Tested in the browser on 19 Dec 2026, all passing:**
- switching how invoices with no IRN count;
- filtering the invoice list;
- clearing I05 by claiming only the correct 7.5% (₦294,000 goes into the claim);
- excluding the duplicate;
- holding I03, which drafts a request to the supplier;
- drafting a readiness note to a supplier;
- the ledger and the CSV contents;
- state kept after a reload, and reset.

On every page and demo view, at phone and desktop width, nothing runs off the side and each page has exactly one main heading. `/contact/?plan=firm` preselects the right option.
