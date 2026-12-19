import { icon, esc, ctaBand, heroCard, invoiceVisual, ledgerVisual, supplierVisual, exportVisual } from '../lib.mjs';
import { URLS } from './shared.mjs';

const seg = (c, id, ic, name, who, problem, how, benefit, visual, cta) => `
<article class="seg" id="${id}">
  <div>
    <div class="ico">${icon(ic)}</div>
    <h2 style="font-size:clamp(1.8rem,3vw,2.4rem)">${name}</h2>
    <dl>
      <div><dt>Who they are</dt><dd>${who}</dd></div>
      <div><dt>The problem</dt><dd>${problem}</dd></div>
      <div><dt>How they'd use ${esc(c.name)}</dt><dd>${how}</dd></div>
      <div><dt>The benefit</dt><dd>${benefit}</dd></div>
    </dl>
    <p class="mt-2 mb-0">${cta}</p>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

const kpmg = `(<a class="text-link" href="${URLS.kpmg}" rel="noopener" target="_blank">KPMG, Feb 2026</a>)`;

export default (c) => ({
  path: '/solutions/',
  title: 'Who it\'s for: distributors, manufacturers, retailers and accounting firms',
  crumb: 'Who it\'s for',
  description: `${c.name} is for Nigerian medium taxpayers with many suppliers, such as distributors, manufacturers and retailers, and for the accounting firms that file VAT for them.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Who it's for</span>
    <h1>For everyone who <em>claims input VAT.</em></h1>
    <p class="lede">${esc(c.name)} starts with Nigeria's medium taxpayers, companies with ₦1bn to ₦5bn turnover, which went live on e-invoicing on 1 July 2026 ${kpmg}, and the accountants who file for them. Jump to: <a class="text-link" href="#distributors">distributors</a>, <a class="text-link" href="#manufacturers">manufacturers</a>, <a class="text-link" href="#retailers">retailers</a>, <a class="text-link" href="#accounting-firms">accounting firms</a>.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${seg(c, 'distributors', 'truck', 'Distributors',
      'Wholesale and distribution companies buying stock, packaging, haulage and services from dozens of suppliers.',
      'Hundreds of invoices a month in every format, from large suppliers on e-invoicing and small ones still on paper. The VAT on them adds up fast.',
      'Forward every invoice to one address; the finance officer works through what fails, and the accountant gets the schedule.',
      'Input VAT claimed with confidence, and a list of the suppliers to chase.',
      heroCard(), `<a class="arrow-link" href="/contact/?plan=volume">Check your supplier invoices</a>`)}
    ${seg(c, 'manufacturers', 'factory', 'Manufacturers',
      'Manufacturers buying raw materials, packaging, maintenance and logistics, often on large single invoices.',
      'One wrong TIN or VAT figure on a big raw-material invoice can put hundreds of thousands of naira of input VAT at risk.',
      'Every inbound invoice checked against the supplier master and the VAT rate before it is posted.',
      'Large claims backed by invoices that pass every check, and corrections requested before month end.',
      invoiceVisual('I05'), `<a class="arrow-link" href="/contact/?plan=volume">Protect large claims</a>`)}
    ${seg(c, 'retailers', 'store', 'Retailers',
      'Retail chains and supermarkets with many small suppliers, local services and branches buying separately.',
      'Many of their suppliers are small companies that only go live on e-invoicing in July 2027 ' + kpmg + ', so paper and PDF invoices will keep coming.',
      'The supplier tracker shows who is ready, and drafts notes to the ones who aren\'t.',
      'A shrinking list of risky suppliers, month by month.',
      supplierVisual(), `<a class="arrow-link" href="/contact/?plan=volume">Track your suppliers</a>`)}
    ${seg(c, 'accounting-firms', 'calc', 'Accounting firms',
      'Firms that keep books and file VAT returns for several medium-sized clients.',
      `Each client sends invoices differently, and the firm carries the questions when a claim is challenged. ACCA has reported a skills gap on e-invoicing inside smaller finance teams (<a class="text-link" href="${URLS.acca}" rel="noopener" target="_blank">ACCA, Feb 2026</a>).`,
      'Each client\'s invoices checked the same way, with a clean schedule per client per month. One view across clients is on the roadmap.',
      'Faster month ends, and evidence for every line of every claim.',
      exportVisual(), `<a class="arrow-link" href="/contact/?plan=firm">Use it for your clients</a>`)}
  </div>
</section>

<section class="section section-white">
  <div class="container narrow">
    <div class="notice neutral">${icon('info')}<p class="mb-0">The dates and findings on this page describe Nigeria's e-invoicing rollout, not results from ${esc(c.name)}, which has no customers yet. The visuals use a fictional company, suppliers and invoices. ${esc(c.name)} is not a tax adviser.</p></div>
  </div>
</section>

${ctaBand()}
`
});
