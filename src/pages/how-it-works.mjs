import { icon, esc, ctaBand, heroCard, invoiceVisual, ledgerVisual, exportVisual } from '../lib.mjs';
import { LIMIT_NOTE } from './shared.mjs';

const step = (n, title, lead, items, visual) => `
<div class="flow-step">
  <span class="flow-num" aria-hidden="true">${n}</span>
  <div><h3>${title}</h3><p>${lead}</p><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>
  <div class="flow-visual reveal">${visual}</div>
</div>`;

export default (c) => ({
  path: '/how-it-works/',
  title: 'How it works: from the supplier\'s invoice to your VAT return',
  crumb: 'How it works',
  description: `How ${c.name} will work: collect every supplier invoice in one place, read it into structured data, check it for the e-invoice markers and consistency, resolve what fails, and export a clean input-VAT schedule for the return.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">How it works</span>
    <h1>Five steps <em>from the invoice to the return.</em></h1>
    <p class="lede">This is how a month of supplier invoices will move through ${esc(c.name)}, from the inbox to the schedule your accountant files from. Everything shown is in development; the visuals come from the demo, with a fictional company, suppliers and invoices.</p>
  </div>
</section>

<section class="section">
  <div class="container flow">
    ${step(1, 'Collect', 'Suppliers or your team forward invoices to one address, or you upload them. Photos of paper invoices work too. Each invoice is kept exactly as received.', ['One inbox for every format.', 'Nothing typed by hand.', 'Originals kept unchanged as evidence.'], heroCard())}
    ${step(2, 'Read', 'Each invoice is read into structured data: supplier, TINs, number, date, IRN, stamp, lines, net, VAT and total. Values that can\'t be read clearly go to a person.', ['Every value linked to the original.', 'Nothing filled in that isn\'t there.', 'Photos and scans included.'], invoiceVisual('I04'))}
    ${step(3, 'Check', 'Fixed checks look for the IRN and stamp, compare the supplier\'s TIN with your records, confirm your TIN as the buyer, recalculate the VAT and the total, and look for duplicates.', ['Each flag names the value and the check.', 'Failures put the VAT at risk.', 'You choose how invoices without an IRN count.'], invoiceVisual('I09'))}
    ${step(4, 'Resolve', 'A named person on your team clears each flag with a reason, holds the invoice and sends the supplier the drafted request, or excludes it from the claim.', ['Nothing is cleared without a person.', 'Each reason is kept on the record.', 'Held VAT moves to the month it is corrected.'], ledgerVisual())}
    ${step(5, 'Export', `The invoices that are safe to claim go to your accountant as a schedule. ${esc(c.name)} keeps the evidence behind every line.`, ['CSV or spreadsheet today in the plan.', 'Accounting-software links on the roadmap.', 'Every line traceable if the claim is questioned.'], exportVisual())}
  </div>
</section>

<section class="section section-white">
  <div class="container split" style="align-items:start">
    <div>
      <span class="label">The hard parts</span>
      <h2>What invoice checks can't settle.</h2>
      <p class="lede">${esc(c.name)} is designed around what it can and can't know, and says so.</p>
    </div>
    <ul class="list-check">
      <li>${icon('check')}<span><b>It isn't a tax adviser.</b> ${esc(LIMIT_NOTE)}</span></li>
      <li>${icon('check')}<span><b>An IRN on the page isn't a confirmed IRN.</b> ${esc(c.name)} checks that an IRN and stamp are present and consistent. Confirming them with the national platform may need an accredited provider as a partner; that is still being worked out.</span></li>
      <li>${icon('check')}<span><b>The rules are still settling.</b> How paper and PDF invoices should be treated during the switch is a question for your adviser, so ${esc(c.name)} lets you set it rather than deciding for you.</span></li>
      <li>${icon('check')}<span><b>Photos vary.</b> Reading a crumpled paper invoice is harder than reading an e-invoice. Uncertain readings go to a person.</span></li>
      <li>${icon('check')}<span><b>The claim is yours.</b> ${esc(c.name)} makes the evidence complete. Your team and your adviser decide what is claimed.</span></li>
    </ul>
  </div>
</section>

${ctaBand('See it for yourself', 'The demo has twelve fictional supplier invoices: check them, clear or hold what fails, track suppliers and export the schedule.')}
`
});
