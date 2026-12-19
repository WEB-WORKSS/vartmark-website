import { icon, esc, ctaBand, founderCards } from '../lib.mjs';
import { URLS } from './shared.mjs';

export default (c) => ({
  path: '/about/',
  title: 'About the company, mission and team',
  crumb: 'About',
  description: `${c.name} was founded in ${c.foundedYear} as an early-stage Nigerian startup building software that checks the invoices companies receive from suppliers against the e-invoicing rules, so they keep the input VAT they are entitled to claim.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">About</span>
    <h1>Everyone built for sending invoices. <em>We're building for receiving them.</em></h1>
    <p class="lede">${c.name} is an early-stage Nigerian company building software that checks every supplier invoice a company receives against the e-invoicing rules, and shows which input VAT is safe to claim.</p>
  </div>
</section>

<section class="section">
  <div class="container split" style="align-items:start">
    <div>
      <h2>Why we started</h2>
      <p>Nigeria's e-invoicing system began with large taxpayers in November 2025, reached medium taxpayers on 1 July 2026, and reaches smaller companies on 1 July 2027 (<a class="text-link" href="${URLS.kpmg}" rel="noopener" target="_blank">KPMG</a>). Cleared invoices carry an IRN and a cryptographic stamp, and invoices that don't comply can put the buyer's input-VAT credit at risk (<a class="text-link" href="${URLS.ey}" rel="noopener" target="_blank">EY</a>).</p>
      <p>The tools sold so far mostly help companies issue and transmit their own invoices. On the receiving side, finance teams still read supplier invoices by hand, while their suppliers move onto the system at different times.</p>
      <p class="mb-0">${c.name} isn't a tax adviser or an e-invoicing provider, and it can't decide what a company may claim. What it can do is check every received invoice the same way, quickly, and keep the evidence. That's what we're building, and it has to prove itself in pilots.</p>
    </div>
    <div class="card reveal">
      <span class="label">Mission</span>
      <p class="lede" style="font-size:1.15rem">Make sure no company loses input VAT it is entitled to because of an invoice nobody checked.</p>
      <hr class="rule" style="margin:20px 0">
      <dl class="dl-facts">
        <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
        <div><dt>First market</dt><dd>${esc(c.firstMarket)}</dd></div>
        <div><dt>Stage</dt><dd>Planning and prototype</dd></div>
        <div><dt>Company type</dt><dd>Privately held</dd></div>
        ${c.legalName ? `<div><dt>Legal entity</dt><dd>${esc(c.legalName)}${c.registrationCountry ? `, ${esc(c.registrationCountry)}` : ''}</dd></div>` : ''}
        ${c.address ? `<div><dt>Address</dt><dd>${esc(c.address)}</dd></div>` : ''}
        <div><dt>Email</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's next</span><h2>Where we are.</h2><p class="lede">Our plan may change based on what pilot partners teach us.</p></div>
    <ol class="roadmap reveal">
      <li><span class="when">Now</span><h3>Build</h3><p>Invoice capture, the e-invoice check, the input-VAT ledger, the supplier tracker and the export; the architecture on AWS; and the in-browser demo.</p></li>
      <li><span class="when">Next</span><h3>Pilot</h3><p>Interview finance teams on what unclaimed VAT costs them; check real supplier invoices with medium taxpayers and accounting firms; measure reading accuracy on real Nigerian invoices.</p></li>
      <li><span class="when">Then</span><h3>Grow</h3><p>IRN confirmation through an accredited partner, links to accounting software, and one view across clients for accounting firms, ahead of smaller companies going live in July 2027.</p></li>
    </ol>
  </div>
</section>

<section class="section" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>The people building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? `${founderCards(c)}<p class="mt-2 muted">To reach the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>` : `<p class="lede">To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`}
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">How we work</span><h2>Three rules.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('doc')}</div><h3>Show the evidence</h3><p>Every flag names the value on the invoice and what it was checked against.</p></div>
      <div class="card reveal"><div class="ico">${icon('alert')}</div><h3>Never give tax advice</h3><p>We check invoices. Your team and your adviser decide what to claim.</p></div>
      <div class="card reveal"><div class="ico">${icon('user')}</div><h3>A person decides</h3><p>No VAT is claimed, held or excluded without someone on your team agreeing.</p></div>
    </div>
  </div>
</section>

${ctaBand('Work with us', 'We are looking for finance teams at medium-sized Nigerian companies, and the accounting firms that serve them, to pilot with.')}
`
});
