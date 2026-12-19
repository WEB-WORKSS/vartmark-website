import { icon, esc, badge, ctaBand, invoiceVisual, ledgerVisual, supplierVisual, exportVisual } from '../lib.mjs';
import { URLS, LIMIT_NOTE } from './shared.mjs';

const F = (id, n, title, stage, what, benefit, when, visual) => `
<article class="feature" id="${id}">
  <div class="f-copy">
    <div class="f-meta"><span class="f-num">0${n} / 05</span>${badge(stage)}</div>
    <h3>${title}</h3>
    ${what}
    <p class="benefit"><b>Why it matters:</b> ${benefit}</p>
    <p class="small muted mb-0">${icon('layers')} <b>When you'd use it:</b> ${when}</p>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

export default (c) => ({
  path: '/product/',
  title: 'Product: invoice capture, e-invoice checks, input-VAT ledger, supplier readiness and accountant export',
  crumb: 'Product',
  description: `The ${c.name} product in detail: capture of supplier invoices from e-invoices, PDFs and photos, e-invoice checks, an input-VAT ledger, a supplier readiness tracker and an export for your accountant. All in development.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Product</span>
    <h1>Five parts. <em>One input-VAT claim you can defend.</em></h1>
    <p class="lede">${c.name} is software for the finance teams and accountants who claim input VAT on the invoices a company receives. All five parts below are in development and have not been used by a real company yet. The visuals on this page come from the in-browser demo: a fictional company, fictional suppliers and fictional invoices.</p>
    <div class="btn-row"><a class="btn btn-primary" href="/demo/">Try the live demo ${icon('arrow')}</a><a class="btn btn-line" href="/how-it-works/">How it works</a></div>
  </div>
</section>

<section class="section">
  <div class="container narrow">
    <div class="notice neutral">${icon('info')}<p class="mb-0"><b>What ${esc(c.name)} isn't.</b> ${esc(LIMIT_NOTE)} The checks are ${esc(c.name)}'s own, built from published descriptions of the e-invoicing system, and each flag says what it checked.</p></div>
  </div>
</section>

<section class="section" style="padding-top:0">
  <div class="container features">
    ${F('invoice-capture', 1, 'Invoice capture', 'dev',
      `<p>Forward supplier invoices to one email address, upload them, or photograph a paper invoice. ${c.name} reads the supplier, both TINs, the invoice number and date, the IRN and stamp if there is one, the line items, the net amount, the VAT and the total, and turns them into one structured record.</p><p>Every value links back to where it was found on the original. Fields that are missing or unreadable are shown as such, never guessed.</p>`,
      'invoices still arrive in every format: validated e-invoices from large suppliers, PDFs by email and paper from smaller ones. Nothing can be checked until it can be read.',
      'every day, as invoices arrive.',
      invoiceVisual('I04'))}
    ${F('e-invoice-check', 2, 'E-invoice check', 'dev',
      `<p>Each invoice is checked for the markers a cleared e-invoice carries, an IRN and a cryptographic stamp or QR code, and for consistency: the supplier's TIN against your own records, your TIN as the buyer, VAT at ${'7.5%'} of the net amount, net plus VAT equal to the total, and the same invoice or IRN appearing twice.</p><p>You choose how invoices with no IRN count while suppliers switch over: at risk, or to review. Each flag says what was checked and against what.</p>`,
      `cleared business invoices receive an IRN and a cryptographic stamp (<a class="text-link" href="${URLS.ey}" rel="noopener" target="_blank">EY, May 2025</a>), and EY noted that non-compliant invoices risk the loss of input-VAT credit. Catching a problem before filing is cheaper than losing the claim later.`,
      'before the VAT return is prepared each month.',
      invoiceVisual('I06'))}
    ${F('input-vat-ledger', 3, 'Input-VAT ledger', 'dev',
      `<p>Every invoice's VAT sits in one of four places: safe to claim, at risk, to review, or held back for a correction. The ledger shows the split by month and by supplier, and keeps who cleared, held or excluded each invoice, and why.</p><p>When a supplier sends a corrected invoice, its VAT moves into the month you can claim it.</p>`,
      'your finance director should know this month\'s claimable input VAT, and how much is waiting on suppliers, before the return is filed, not after.',
      'at month end, and whenever someone asks what the claim rests on.',
      ledgerVisual())}
    ${F('supplier-readiness', 4, 'Supplier readiness tracker', 'dev',
      `<p>${c.name} learns from the invoices themselves which suppliers send validated e-invoices, which are switching and which still send PDFs or paper, and how much of your VAT depends on each.</p><p>For suppliers that aren't ready, it drafts a note asking them to issue invoices through the e-invoicing system, for you to send.</p>`,
      `taxpayers under ₦1bn turnover only go live on 1 July 2027 (<a class="text-link" href="${URLS.kpmg}" rel="noopener" target="_blank">KPMG, Feb 2026</a>). Until then, a medium company's supplier base will be mixed, and the ones that aren't ready are where the risk sits.`,
      'monthly, and when choosing or renewing suppliers.',
      supplierVisual())}
    ${F('accountant-export', 5, 'Accountant export', 'dev',
      `<p>The invoices that are safe to claim, with supplier, TIN, invoice number, date, IRN, net amount and the VAT claimed, as a CSV or spreadsheet for whoever prepares the return. Links to accounting software are on the roadmap.</p><p>The evidence behind each line stays in ${c.name}: the original invoice, the checks and any decision.</p>`,
      'the person filing the return gets a clean, checked list instead of a folder of PDFs, and every line can be traced if the claim is questioned.',
      'at month end, or whenever your accountant asks.',
      exportVisual())}
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's built</span><h2>Honest labels.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Status of each part of ${esc(c.name)}</caption>
        <thead><tr><th scope="col">Part</th><th scope="col">Status</th><th scope="col">Where you can try it today</th></tr></thead>
        <tbody>
          <tr><th scope="row">Invoice capture</th><td>${badge('dev')}</td><td>Demo, with twelve pre-set sample invoices; no document is read</td></tr>
          <tr><th scope="row">E-invoice check</th><td>${badge('dev')}</td><td>Demo, with six checks on sample data</td></tr>
          <tr><th scope="row">Input-VAT ledger</th><td>${badge('dev')}</td><td>Demo, by month and by supplier</td></tr>
          <tr><th scope="row">Supplier readiness tracker</th><td>${badge('dev')}</td><td>Demo, with draft notes to suppliers</td></tr>
          <tr><th scope="row">Accountant export</th><td>${badge('dev')}</td><td>Demo, CSV made in your browser</td></tr>
          <tr><th scope="row">Confirming an IRN with the national platform</th><td>${badge('roadmap')}</td><td>Not yet; may need an accredited provider as a partner</td></tr>
          <tr><th scope="row">Links to accounting software</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
          <tr><th scope="row">One view across many clients, for accounting firms</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

${ctaBand()}
`
});
