# Vartmark website

A static multi-page site, plus an in-browser demo that runs on a fictional company, fictional suppliers and fictional invoices. There is no framework and there are no dependencies. The build needs Node 18 or later.

```
npm run build     # writes dist/ and runs QA checks (links, anchors, one h1 per page, no placeholder text)
npm run preview   # serves dist/ at http://localhost:4339 with clean URLs and the 404 page
```

## Where things live

| Path | What |
|---|---|
| `src/config.json` | **All company facts**: name, domain, email, founders, legal name, address and form endpoint. Blank fields are left off the site; nothing is filled in for them. A founder added here appears on the home page, the About page, the footer and the structured data. |
| `src/pages/*.mjs` | One file per route. The published figures and their sources are in `src/pages/shared.mjs`. |
| `src/lib.mjs` | The layout (head, SEO, JSON-LD, header, footer), icons, logo and product visuals. |
| `src/assets/js/model.js` | The fictional company, seven suppliers, twelve November invoices, two filed months, and the checks: duplicate, no IRN, IRN without stamp, supplier TIN, buyer TIN, VAT at 7.5% and totals. No document is read and no AI runs: each invoice's contents are pre-set. |
| `src/assets/js/demo.js` | The `/demo` app, with three views:<ul><li>invoices (`#/invoices`, and `#/invoice/I01` to `I12`)</li><li>suppliers (`#/suppliers`)</li><li>VAT ledger (`#/ledger`), with the CSV export</li></ul>State is kept in `localStorage` under `vartmark-demo-v1`. |
| `src/assets/css/` | `site.css` (the design system) and `demo.css`. |
| `infra/contact-form/` | An optional AWS Lambda + Amazon SES handler for the contact form. |
| `tools/og.html` | The source for `og-image.png` (1200×630). |

## Routes

| Route | Anchors or parameters |
|---|---|
| `/` | `#team` |
| `/product/` | `#invoice-capture`, `#e-invoice-check`, `#input-vat-ledger`, `#supplier-readiness`, `#accountant-export` |
| `/how-it-works/` | |
| `/solutions/` | `#distributors`, `#manufacturers`, `#retailers`, `#accounting-firms` |
| `/technology/` | |
| `/security/` | |
| `/pricing/` | |
| `/about/` | `#team` |
| `/demo/` | `#/invoices`, `#/invoice/I01`…`I12`, `#/suppliers`, `#/ledger` |
| `/contact/` | `?plan=volume`, `firm`, `pilot` or `other` preselects "Interested in" |
| `/privacy/`, `/terms/` | |
| `/404.html` | Branded not-found page |

## The demo's numbers

- VAT is checked at 7.5% of the net amount. At the start, ₦2,363,050 of VAT sits on twelve invoices: ₦975,000 safe to claim, ₦1,155,550 at risk on six invoices and ₦232,500 to review on two.
- The IRNs are made up and do not follow the real format. The checks are Vartmark's own sample rules, not the text of any law or NRS guideline, and the site says so.

## Rebuilding the share image

Edit `tools/og.html`, then render it with Edge or Chrome in headless mode:

```
msedge --headless=new --disable-gpu --hide-scrollbars --window-size=1200,630 --virtual-time-budget=6000 --screenshot=src/assets/img/og-image.png file:///<full path>/tools/og.html
```

The figures on the card match the demo's starting state; update both together.

## Deploying

`vercel.json` is set up for Vercel (`node build.mjs`, output `dist/`, trailing slashes). Any static host works: upload `dist/` and serve `404.html` for missing pages.
