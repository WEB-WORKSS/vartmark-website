import { icon, esc, badge, ctaBand } from '../lib.mjs';

export default (c) => ({
  path: '/security/',
  title: 'Security, data and honest limits',
  crumb: 'Security',
  description: `How ${c.name} is designed to keep each company's invoices, supplier records and tax details private, show the basis of every flag, leave every claim decision with your team, and never act as a tax adviser, with an honest list of what isn't settled yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Security &amp; data</span>
    <h1>Your invoices stay yours. <em>Every flag shows its check.</em></h1>
    <p class="lede">Companies will trust ${esc(c.name)} with their suppliers, their purchase amounts and the evidence behind their VAT claims. These are the rules it is being designed around. The product is in development, so this page also says plainly what isn't built or settled yet.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Principles</span><h2>Six commitments.</h2><p class="lede">These are design commitments for the product being built, not claims about a running service.</p></div>
    <div class="grid g-2">
      <div class="card"><div class="ico">${icon('lock')}</div><h3>Private to your company</h3><p>Invoices, supplier records, amounts and decisions are visible only to the people you invite, such as your accountant.</p></div>
      <div class="card"><div class="ico c">${icon('ban')}</div><h3>Never shared or used for training</h3><p>Your data is not shared with suppliers or other customers, not sold, and not used to train AI models.</p></div>
      <div class="card"><div class="ico">${icon('doc')}</div><h3>Every flag names its check</h3><p>Each flag shows the value on the invoice, what it was compared with, and where that came from: your supplier records, the VAT rate or another invoice.</p></div>
      <div class="card"><div class="ico c">${icon('user')}</div><h3>Your team decides</h3><p>${esc(c.name)} never claims, holds or excludes VAT on its own. A named person on your team does, and the reason is recorded.</p></div>
      <div class="card"><div class="ico">${icon('alert')}</div><h3>Not tax advice, and says so</h3><p>${esc(c.name)} checks invoices against published rules and your records. Whether to claim is for you and your tax adviser.</p></div>
      <div class="card"><div class="ico c">${icon('scale')}</div><h3>Says when it isn't sure</h3><p>When an invoice can't be read clearly or a field is missing, ${esc(c.name)} says so and asks a person to check. It never fills in an IRN, TIN or amount.</p></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container ai-grid">
    <div>
      <span class="label">The AI</span>
      <h2>What the AI is allowed to do.</h2>
      <p class="lede">We plan to use Amazon Textract to read invoices, and Amazon Bedrock to classify them, normalise fields and explain flags. Their jobs are narrow.</p>
    </div>
    <div class="dd">
      <div class="card"><h3>${icon('check')}Allowed</h3><ul><li>Read invoices, PDFs and photos.</li><li>Normalise supplier names and tax fields.</li><li>Explain flags in plain words.</li><li>Draft requests to suppliers for your review.</li></ul></div>
      <div class="card"><h3>${icon('ban')}Not allowed</h3><ul><li>Decide what is safe: checks are fixed rules.</li><li>Fill in a value that isn't on the invoice.</li><li>Claim, hold or exclude VAT.</li><li>Contact a supplier or the NRS on your behalf.</li></ul></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Data handling</span><h2>How data will be handled.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Planned data handling</caption>
        <thead><tr><th scope="col">Data</th><th scope="col">Why it's needed</th><th scope="col">Plan</th></tr></thead>
        <tbody>
          <tr><th scope="row">Names and emails of the people who use it</th><td>Sign-in, and recording who made each decision</td><td>Used only to run the service; reviewed under the Nigeria Data Protection Act 2023 before any pilot</td></tr>
          <tr><th scope="row">Supplier invoices, as received</th><td>Reading and checking each invoice</td><td>Stored as received, encrypted; private to the company; kept for the period the e-invoice archiving rules require, once confirmed</td></tr>
          <tr><th scope="row">Supplier records and TINs</th><td>Checking each invoice's supplier</td><td>Private to the company</td></tr>
          <tr><th scope="row">Flags, decisions, drafts and the activity log</th><td>The ledger, the export and audits</td><td>Private to the company and anyone it invites</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Honest status</span><h2>What isn't built or settled yet.</h2></div>
    <ul class="list-check">
      <li>${icon('clock')}<span><b>The product itself.</b> All features are ${badge('dev')}. ${esc(c.name)} has no customers and has not checked a real invoice; only this website and the in-browser demo exist today.</span></li>
      <li>${icon('clock')}<span><b>Reading accuracy.</b> How often invoices, especially photos of paper ones, are read correctly hasn't been measured.</span></li>
      <li>${icon('clock')}<span><b>Access and accreditation.</b> Whether ${esc(c.name)} can confirm IRNs with the national platform, and whether a checking tool needs accreditation or a partner, still has to be checked against the NRS and NITDA guidelines.</span></li>
      <li>${icon('clock')}<span><b>Record-keeping.</b> The archiving period for e-invoices, and data protection obligations under the Nigeria Data Protection Act 2023, still have to be reviewed with advisers.</span></li>
      <li>${icon('clock')}<span><b>Liability.</b> Terms must make clear that claim decisions stay with the customer and its adviser. They have to be reviewed by lawyers before any pilot.</span></li>
      <li>${icon('clock')}<span><b>Hosting and certifications.</b> The AWS Region isn't chosen, and ${esc(c.name)} holds no security certifications today.</span></li>
    </ul>
  </div>
</section>

${ctaBand('Questions about your data?', `Email ${esc(c.email)}. We'd rather answer hard questions now than after launch.`)}
`
});
