import { icon } from '../lib.mjs';

export default (c) => ({
  path: '/demo/',
  title: 'Live demo on sample supplier invoices',
  crumb: 'Live demo',
  description: `Try ${c.name} in your browser on sample data: a fictional Lagos distributor with twelve supplier invoices from November. Check each one, clear or hold what fails, track supplier readiness and export the input-VAT schedule.`,
  styles: '<link rel="stylesheet" href="/assets/css/demo.css">',
  scripts: '<script type="module" src="/assets/js/demo.js"></script>',
  body: `
<section class="page-hero demo-hero">
  <div class="container">
    <span class="label">Live demo</span>
    <h1>Check twelve supplier invoices. <em>On sample data.</em></h1>
    <p class="lede">A fictional Lagos distributor, a medium taxpayer, has received twelve invoices from seven fictional suppliers in November. Open each one to see what was read and what failed, clear findings with a reason or hold the invoice for a correction, see which suppliers are ready for e-invoicing, and download the schedule for the accountant.</p>
  </div>
</section>

<section class="demo-section">
  <div class="container">
    <div class="demo-note" role="note">${icon('info')}<p><b>Demo · Sample data.</b> The company, suppliers, TINs, invoice numbers, IRNs, amounts and earlier months are all fictional; Lagos is used only for setting. The IRNs are made up and don't follow the real format. The checks are ${c.name}'s own rules on sample data, not the text of any law or NRS guideline, and VAT is checked at the standard 7.5% rate. No invoice is read, no AI runs, nothing is checked with the NRS, and nothing is sent to any supplier. ${c.name} is itself in development and is not tax advice. Your changes are saved only in this browser until you reset.</p></div>
    <div class="demo-app" id="demo-app" aria-live="polite">
      <noscript><div class="card"><h2>The demo needs JavaScript</h2><p>Turn on JavaScript to run it, or read <a href="/how-it-works/">how ${c.name} works</a>.</p></div></noscript>
    </div>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="cta">
      <div><h2>Try it on your own invoices?</h2><p>We're looking for finance teams and accounting firms in Nigeria for our first pilots.</p></div>
      <div class="btn-row"><a class="btn btn-accent" href="/contact/?plan=volume">Join the pilot ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/contact/?plan=pilot">Become a pilot partner</a></div>
    </div>
  </div>
</section>
`
});
