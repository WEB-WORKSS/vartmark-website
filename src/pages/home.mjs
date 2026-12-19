import { icon, esc, badge, yes, no, part, ctaBand, founderCards, heroCard, invoiceVisual, ledgerVisual, supplierVisual } from '../lib.mjs';
import { STATS, SIGNALS, SOURCE_NOTE, LIMIT_NOTE } from './shared.mjs';

export const statLinks = (s) => (s.url ? `Source: <a href="${s.url}" rel="noopener" target="_blank">${esc(s.source)}</a>` : esc(s.source));

export default (c) => ({
  path: '/',
  title: `${c.name}: claim every naira of input VAT`,
  description: `${c.name} is building software that checks the invoices Nigerian companies receive from suppliers against the new e-invoicing rules, flags the ones that put input VAT at risk, and keeps a ledger of what is safe to claim before the VAT return is filed. In development; pilot partners wanted.`,
  body: `
<section class="hero">
  <div class="container hero-grid">
    <div>
      <span class="pill"><span class="dot" aria-hidden="true"></span>In development · pilot partners wanted</span>
      <h1>Claim every naira <em>of input VAT.</em></h1>
      <p class="lede">E-invoicing has reached Nigeria's medium-sized companies. Most tools help you send invoices. ${c.name} checks the ones your suppliers send you: it reads each e-invoice, PDF or photo, looks for the IRN and stamp, checks both TINs and the VAT, and shows which VAT is safe to claim and which is at risk, before you file.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/contact/">Join the pilot ${icon('arrow')}</a>
        <a class="btn btn-line" href="/demo/">Try the live demo</a>
      </div>
      <p class="hero-note">${c.name} has no customers yet. The card shows the demo: a fictional Lagos distributor with twelve supplier invoices from November.</p>
    </div>
    <div class="hero-cards">
      ${heroCard()}
    </div>
  </div>
</section>

<section class="strip" aria-label="Who it's for">
  <div class="container strip-inner">
    <span class="strip-label">Built for</span>
    <ul class="strip-list">
      <li>${icon('truck')}Distributors</li>
      <li>${icon('factory')}Manufacturers</li>
      <li>${icon('store')}Retailers</li>
      <li>${icon('calc')}Accounting firms</li>
    </ul>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="hl-grid reveal">
      <div class="hl"><b>Every invoice read</b><p>E-invoices, PDFs and photos of paper. ${badge('dev')}</p></div>
      <div class="hl"><b>Every marker checked</b><p>IRN, stamp, both TINs, the VAT and the totals. ${badge('dev')}</p></div>
      <div class="hl"><b>Every naira accounted for</b><p>Safe, at risk or held, by supplier and month. ${badge('dev')}</p></div>
      <div class="hl"><b>Every supplier tracked</b><p>Who sends validated e-invoices, and who doesn't yet. ${badge('dev')}</p></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">The rules</span><h2>The invoices changed. <em>The checks didn't.</em></h2>
      <p class="lede">Under the new rules, an invoice between businesses is cleared on the national system and carries an IRN and a stamp. A buyer receives dozens or hundreds of invoices a month, some validated and some still on paper, and has to know which ones its VAT claim can rest on.</p></div>
    <div class="facts-grid">
      ${STATS.map((s) => `<article class="fact reveal"><b>${esc(s.figure)}</b><p>${esc(s.text)}</p><span class="src">${statLinks(s)}</span></article>`).join('')}
    </div>
    <p class="src-note">${SOURCE_NOTE}</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Why now</span><h2>Enforcement is close. <em>Suppliers aren't all ready.</em></h2><p class="lede">${esc(c.name)} works on the buyer's side, in the gap between the rules taking effect and every supplier following them.</p></div>
    <div class="grid g-2">
      ${SIGNALS.map((r) => `<div class="card reveal"><h3>${esc(r.title)}</h3><p class="muted">${esc(r.text)}</p><p class="small mb-0">${statLinks(r)}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head center"><span class="label">Today vs. with ${esc(c.name)}</span><h2>From a pile of invoices <em>to a claim you can defend.</em></h2></div>
    <div class="ba reveal">
      <div class="b"><h3>Today</h3><ul>
        <li>${icon('x')}<span>Invoices arrive by email, WhatsApp and courier.</span></li>
        <li>${icon('x')}<span>Someone types them into a spreadsheet.</span></li>
        <li>${icon('x')}<span>Nobody checks for an IRN or the right TIN.</span></li>
        <li>${icon('x')}<span>Duplicates and wrong VAT slip into the claim.</span></li>
        <li>${icon('x')}<span>Problems surface in an audit, months later.</span></li>
      </ul></div>
      <div class="a"><h3>With ${esc(c.name)}</h3><ul>
        <li>${icon('check')}<span>Forward or upload every invoice in one place.</span></li>
        <li>${icon('check')}<span>Each one read into structured data.</span></li>
        <li>${icon('check')}<span>IRN, stamp, TINs and VAT checked every time.</span></li>
        <li>${icon('check')}<span>At-risk VAT held back with a request drafted.</span></li>
        <li>${icon('check')}<span>A clean schedule for the return, with the evidence.</span></li>
      </ul></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Product</span><h2>Five parts, one input-VAT claim.</h2><p class="lede">All five are in development. See each one on the <a class="text-link" href="/product/">product page</a>.</p></div>
    <div class="grid g-3">
      <a class="card card-link reveal" href="/product/#invoice-capture"><div class="ico">${icon('inbox')}</div><h3>Invoice capture</h3><p class="muted">E-invoices, PDFs, emails and photos of paper invoices turned into structured line items.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#e-invoice-check"><div class="ico c">${icon('stamp')}</div><h3>E-invoice check</h3><p class="muted">Missing IRNs and stamps, wrong TINs, wrong VAT, bad totals and duplicates flagged.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#input-vat-ledger"><div class="ico">${icon('coin')}</div><h3>Input-VAT ledger</h3><p class="muted">Which VAT is safe to claim and which is at risk, by supplier and by month.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#supplier-readiness"><div class="ico c">${icon('users')}</div><h3>Supplier readiness</h3><p class="muted">Which suppliers send validated e-invoices, which still send paper, and a note to send them.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#accountant-export"><div class="ico">${icon('down')}</div><h3>Accountant export</h3><p class="muted">The invoices that are safe to claim, as a schedule for the VAT return.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/demo/"><div class="ico c">${icon('play')}</div><h3>Try it now</h3><p class="muted">Check twelve sample invoices in your browser. No sign-up.</p><span class="arrow-link">Open the demo</span></a>
    </div>
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">How it works</span><h2>From the supplier's invoice <em>to your VAT return.</em></h2></div>
    <ol class="steps reveal">
      <li><h3>Collect</h3><p>Forward invoices to one address, or upload them.</p></li>
      <li><h3>Read</h3><p>Each invoice becomes structured data.</p></li>
      <li><h3>Check</h3><p>IRN, stamp, TINs, VAT, totals, duplicates.</p></li>
      <li><h3>Resolve</h3><p>Clear with a reason, hold for a correction, or exclude.</p></li>
      <li><h3>Export</h3><p>Hand your accountant the safe schedule.</p></li>
    </ol>
    <p class="mt-2"><a class="arrow-link" href="/how-it-works/">See each step in detail</a></p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">E-invoice check</span>
      <h2>One digit off. <em>₦195,000 at risk.</em></h2>
      <p class="lede">An e-invoice can carry an IRN and a stamp and still be wrong: here the supplier's TIN has two digits swapped. ${esc(c.name)} compares every invoice with your own supplier records, so the claim matches what your supplier reported.</p>
      <a class="arrow-link" href="/demo/#/invoice/I06">See this invoice in the demo</a>
    </div>
    <div class="reveal">${invoiceVisual('I06')}</div>
  </div>
</section>

<section class="section section-white">
  <div class="container split">
    <div class="reveal">${supplierVisual()}</div>
    <div>
      <span class="label">Supplier readiness</span>
      <h2>Not every supplier <em>is on the system yet.</em></h2>
      <p class="lede">Smaller companies only go live in July 2027. Until then, some of your suppliers will keep sending PDFs and paper. ${esc(c.name)} shows who is ready, who is switching and how much VAT depends on the ones who aren't, and drafts the note asking them to change.</p>
      <a class="arrow-link" href="/product/#supplier-readiness">How the tracker will work</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Input-VAT ledger</span>
      <h2>Know your number <em>before you file.</em></h2>
      <p class="lede">The ledger splits each month's input VAT into what is safe to claim, what is at risk and what you held back for a correction. When a corrected invoice arrives, the VAT moves into the month you can claim it.</p>
      <a class="arrow-link" href="/demo/#/ledger">See the ledger in the demo</a>
    </div>
    <div class="reveal">${ledgerVisual()}</div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Compared</span><h2>How finance teams check supplier invoices today.</h2></div>
    <div class="table-wrap reveal">
      <table>
        <caption class="sr-only">How ${esc(c.name)} compares with common ways of handling supplier invoices</caption>
        <thead><tr><th scope="col">Capability</th><th scope="col">Spreadsheet by hand</th><th scope="col">Accounting software</th><th scope="col">E-invoicing provider (sending side)</th><th scope="col" class="col-us">${esc(c.name)} (in development)</th></tr></thead>
        <tbody>
          <tr><th scope="row">Reads PDFs and photos of paper invoices</th><td>${no()}</td><td>${part('Some do')}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Flags received invoices with no IRN or stamp</th><td>${no()}</td><td>${part('Varies')}</td><td>${part('Varies')}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Checks TINs against your supplier records</th><td>${no()}</td><td>${part('Varies')}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Catches duplicates and wrong VAT</th><td>${part('If someone looks')}</td><td>${part('Duplicates, often')}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Tracks which suppliers are ready</th><td>${no()}</td><td>${no()}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Issues and transmits your own e-invoices</th><td>${no()}</td><td>${part('With a provider')}</td><td>${yes()}</td><td class="col-us">${no()}</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">Compares common ways of working, not named companies; individual products differ. ${esc(c.name)} is meant to sit alongside your accounting software and your e-invoicing provider, not replace them. Its column describes the product being built. ${esc(LIMIT_NOTE)}</p>
  </div>
</section>

<section class="section">
  <div class="container ai-grid">
    <div>
      <span class="label">How the AI is used</span>
      <h2>AI reads. <em>Rules check. You decide.</em></h2>
      <div class="dd mt-2">
        <div class="card"><h3>${icon('check')}What it does</h3><ul><li>Reads invoices in any layout, including photos.</li><li>Normalises supplier names and tax fields.</li><li>Explains each flag in plain words.</li><li>Drafts the request to the supplier for your review.</li></ul></div>
        <div class="card"><h3>${icon('ban')}What it never does</h3><ul><li>Decide what is safe: fixed checks do.</li><li>Invent an IRN, TIN or amount.</li><li>File your return or claim VAT.</li><li>Send anything to a supplier or the NRS.</li></ul></div>
      </div>
      <p class="mt-2"><a class="arrow-link" href="/technology/">See the proposed architecture</a></p>
    </div>
    <div class="reveal">${invoiceVisual('I05')}<p class="mock-caption">Every flag names the value on the invoice and what it was checked against.</p></div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Your data</span><h2>Your invoices stay yours.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('lock')}</div><h3>Private to your company</h3><p class="muted">Invoices, supplier records and amounts are visible only to the people you invite, such as your accountant.</p></div>
      <div class="card reveal"><div class="ico c">${icon('ban')}</div><h3>Never sold or shared</h3><p class="muted">Your data is not shared with suppliers or other customers, or used to train AI models.</p></div>
      <div class="card reveal"><div class="ico">${icon('scale')}</div><h3>Reviewed under Nigerian law</h3><p class="muted">Data protection and e-invoice record-keeping rules will be reviewed with advisers before the first pilot.</p></div>
    </div>
    <p class="mt-2"><a class="arrow-link" href="/security/">Read about security and data</a></p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal"><div class="plans" style="grid-template-columns:1fr"><div class="plan featured"><span class="ribbon">Pricing model</span><h3>Not decided yet</h3><p class="for">Pilots will test a monthly subscription based on how many supplier invoices are checked, for finance teams and for accounting firms filing for several clients.</p><p class="small muted mb-0">${icon('info')} No prices are set. Nothing is charged today.</p></div></div></div>
    <div>
      <span class="label">Pricing</span>
      <h2>Cheaper than <em>one lost claim.</em></h2>
      <p class="lede">A single invoice that fails can cost more input VAT than a month of checking. Whether that holds at a price finance teams will pay is what the pilots will test.</p>
      <a class="arrow-link" href="/pricing/">See the pricing page</a>
    </div>
  </div>
</section>

<section class="section section-white" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>Who is building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? founderCards(c) : `<p class="lede">${esc(c.name)} is an early-stage company founded in ${c.foundedYear}. To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`}
    <dl class="dl-facts mt-3">
      <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
      <div><dt>First market</dt><dd>${esc(c.firstMarket)}</dd></div>
      <div><dt>Stage</dt><dd>Planning and prototype</dd></div>
      ${c.founders.map((f) => `<div><dt>${esc(f.title)}</dt><dd>${esc(f.name)}</dd></div>`).join('')}
    </dl>
    <p class="mt-2"><a class="arrow-link" href="/about/#team">More about the company</a></p>
  </div>
</section>

${ctaBand()}
`
});
