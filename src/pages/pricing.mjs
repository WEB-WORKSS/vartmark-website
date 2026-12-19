import { icon, esc, badge, ctaBand } from '../lib.mjs';

const li = (t) => `<li>${icon('check')}<span>${t}</span></li>`;

export default (c) => ({
  path: '/pricing/',
  title: 'Pricing: a monthly subscription by supplier-invoice volume',
  crumb: 'Pricing',
  description: `How ${c.name} plans to charge: a monthly subscription based on the number of supplier invoices checked, for finance teams and for accounting firms filing VAT for several clients. Prices are not set yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Pricing</span>
    <h1>Priced by the invoices <em>you check.</em></h1>
    <p class="lede">This is the model we plan to test. Prices aren't set yet, and pilot terms are agreed in writing with each early partner.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <p class="notice">${icon('info')}<span><b>Prices are not set yet.</b> Everything below is a working assumption that pilots will test, and it may change. Nothing is charged today.</span></p>
    <div class="plans mt-3">
      <article class="plan featured">
        <span class="ribbon">Core plan</span>
        <h3>Finance teams</h3>
        <p class="for">Medium-sized companies with many suppliers.</p>
        <p><b>A monthly price by the number of supplier invoices checked.</b> Price not set.</p>
        <ul>${li('Invoice capture and e-invoice checks')}${li('Input-VAT ledger by supplier and month')}${li('Supplier readiness tracker')}${li('Export for your accountant')}</ul>
        <a class="btn btn-primary" href="/contact/?plan=volume">Check your supplier invoices</a>
      </article>
      <article class="plan">
        <h3>Accounting firms</h3>
        <p class="for">Firms filing VAT for several clients.</p>
        <p><b>A monthly price by invoices checked across clients.</b> Price not set.</p>
        <ul>${li('Each client kept separate')}${li('A schedule per client per month')}${li('One view across clients is on the roadmap')}</ul>
        <a class="btn btn-line" href="/contact/?plan=firm">Ask about firm pricing</a>
      </article>
      <article class="plan">
        <h3>Accounting-software links ${badge('roadmap')}</h3>
        <p class="for">Teams that post invoices in accounting software.</p>
        <p><b>Checked invoices sent straight to your books.</b> Price not set.</p>
        <ul>${li('No re-typing of the schedule')}${li('Held invoices marked in your system')}${li('Whether to charge for it is a pilot question')}</ul>
        <a class="btn btn-line" href="/contact/?plan=other">Ask about integrations</a>
      </article>
      <article class="plan">
        <h3>Pilot partners</h3>
        <p class="for">The first companies to try ${esc(c.name)}.</p>
        <p><b>Terms agreed in writing</b> with each partner, before any invoices are shared.</p>
        <ul>${li('One or two months of supplier invoices')}${li('Our checks compared with your own review')}${li('Your feedback shapes the product')}</ul>
        <a class="btn btn-line" href="/contact/?plan=pilot">Talk to us about a pilot</a>
      </article>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Who pays what</span><h2>Where the money comes from.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">${esc(c.name)} revenue streams</caption>
        <thead><tr><th scope="col">Stream</th><th scope="col">Who pays</th><th scope="col">Basis</th><th scope="col">Price</th></tr></thead>
        <tbody>
          <tr><th scope="row">Company subscription</th><td>Finance teams at medium-sized companies</td><td>Supplier invoices checked per month</td><td>Not set</td></tr>
          <tr><th scope="row">Firm subscription</th><td>Accounting firms</td><td>Invoices checked per month, across clients</td><td>Not set</td></tr>
          <tr><th scope="row">Integrations (later)</th><td>Larger customers</td><td>To be decided</td><td>Not set</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">${esc(c.name)} takes no money from suppliers, and no supplier can pay to change a flag. The first step is interviewing finance teams about what an unclaimed VAT amount costs them.</p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Why it's worth paying for</span>
      <h2>Cheaper than <em>one lost claim.</em></h2>
    </div>
    <p class="lede">This is our assumption, and pilots have to test it: each invoice that fails the checks puts its input VAT at risk, and catching it before filing costs less than losing the claim. Whether finance teams see that as worth a separate tool, or expect it inside their accounting software, is the main thing pilots must answer.</p>
  </div>
</section>

${ctaBand()}
`
});
