import { icon, esc, badge, ctaBand } from '../lib.mjs';

// [service, purpose]
const SERVICES = [
  ['Amazon Textract', 'Extracts text, tables and line items from invoice PDFs, scans and phone photos.'],
  ['Amazon Bedrock', 'Classifies invoices, normalises supplier and tax fields, and explains each flag in plain language. It does not decide what passes.'],
  ['AWS Lambda', 'Runs the capture, check and export steps without managing servers.'],
  ['Amazon S3', 'Stores original invoice files and exports, unchanged.'],
  ['Amazon DynamoDB', 'Holds invoice records, the input-VAT ledger, supplier readiness and the activity log.'],
  ['Amazon API Gateway', 'Secure API for the web app, and later for links to accounting software.'],
  ['Amazon SES', 'Receives invoices forwarded to each customer\'s intake address. Nothing is sent to suppliers automatically.'],
  ['AWS Step Functions', 'Runs each invoice through reading, checking and review in order, with retries when a document can\'t be read first time.'],
  ['Amazon Cognito', 'Sign-in for each customer\'s team and its accountant, with each customer\'s data kept separate.'],
  ['AWS KMS', 'Manages the keys that encrypt stored invoices and records.'],
  ['Amazon CloudWatch + AWS CloudTrail', 'Monitoring and alarms for the service, and a record of administrative actions.']
];
const FROM_CONCEPT = 6;

export default (c) => ({
  path: '/technology/',
  title: 'Technology: proposed architecture on AWS',
  crumb: 'Technology',
  description: `The architecture ${c.name} proposes to build on AWS: Amazon Textract to read supplier invoices, Amazon Bedrock to normalise fields and explain flags, AWS Lambda for the checks, and S3, DynamoDB and API Gateway behind the web app and integrations. Nothing is deployed yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Technology</span>
    <h1>A proposed architecture <em>for checking every invoice.</em></h1>
    <p class="lede">${esc(c.name)} is in development. This is the architecture we plan to build on AWS. Every service below is proposed: none is deployed or tested yet, and we'll update this page as that changes.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Status</span><h2>Where each piece stands.</h2></div>
    <div class="grid g-3">
      <div class="card"><h3>Deployed and tested</h3><p class="muted mb-0">None yet.</p></div>
      <div class="card"><h3>Configured, not yet tested</h3><p class="muted mb-0">None yet.</p></div>
      <div class="card"><h3>Proposed</h3><p class="muted mb-0">All ${SERVICES.length} services listed on this page.</p></div>
    </div>
    <p class="table-note">This public website is a static site and does not run on the architecture below. The demo runs entirely in your browser: no invoice is read, no AI runs, and nothing is uploaded or sent.</p>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Architecture</span><h2>How an invoice would be checked.</h2></div>
    <figure class="arch">
      <svg viewBox="0 0 980 500" role="img" aria-labelledby="arch-t arch-d" font-family="Figtree, sans-serif">
        <title id="arch-t">Proposed ${esc(c.name)} architecture on AWS</title>
        <desc id="arch-d">Suppliers and staff forward invoices by email through Amazon SES, and the finance team and accountant use the web app through Amazon API Gateway, signing in through Amazon Cognito. AWS Step Functions runs each invoice through its steps, calling AWS Lambda, which applies the checks using the supplier records entered by the customer. Lambda uses Amazon Textract to read invoices and Amazon Bedrock to normalise fields and explain flags. Originals and exports are stored in Amazon S3, encrypted with AWS KMS, and invoice records, the ledger, supplier readiness and decisions are kept in Amazon DynamoDB. CloudWatch and CloudTrail provide monitoring and audit. Confirming IRNs with the national platform, through an accredited provider, is shown as a future, unconfirmed link.</desc>
        <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" fill="#625e78"/></marker></defs>
        <g fill="#fff" stroke="#c7c3d8" stroke-width="1.5">
          <rect x="20" y="40" width="160" height="66" rx="10"/><rect x="20" y="150" width="160" height="66" rx="10"/><rect x="20" y="300" width="160" height="66" rx="10" fill="#e9e6fa"/>
          <rect x="220" y="95" width="170" height="66" rx="10"/><rect x="220" y="230" width="170" height="66" rx="10"/>
          <rect x="425" y="146" width="170" height="80" rx="10"/>
          <rect x="640" y="30" width="320" height="62" rx="10"/><rect x="640" y="122" width="320" height="62" rx="10"/><rect x="640" y="214" width="320" height="62" rx="10"/><rect x="640" y="306" width="320" height="62" rx="10"/>
          <rect x="425" y="420" width="535" height="52" rx="10"/>
          <rect x="220" y="330" width="170" height="66" rx="10" stroke-dasharray="5 4" fill="#f5f4f9"/>
        </g>
        <g font-size="14" font-weight="700" fill="#1b1636">
          <text x="100" y="70" text-anchor="middle">Suppliers &amp; staff</text><text x="100" y="180" text-anchor="middle">Finance team</text><text x="100" y="330" text-anchor="middle">Supplier records</text>
          <text x="305" y="125" text-anchor="middle">Amazon SES</text><text x="305" y="260" text-anchor="middle">API Gateway</text>
          <text x="510" y="176" text-anchor="middle">Step Functions</text><text x="510" y="198" text-anchor="middle">+ AWS Lambda</text>
          <text x="800" y="58" text-anchor="middle">Amazon Textract</text>
          <text x="800" y="150" text-anchor="middle">Amazon Bedrock</text>
          <text x="800" y="242" text-anchor="middle">Amazon S3 + AWS KMS</text>
          <text x="800" y="334" text-anchor="middle">Amazon DynamoDB</text>
          <text x="305" y="360" text-anchor="middle">IRN confirmation</text>
          <text x="692" y="451" text-anchor="middle">Cognito · CloudWatch · CloudTrail: sign-in, monitoring, audit</text>
        </g>
        <g font-size="12" fill="#625e78">
          <text x="100" y="90" text-anchor="middle">forwarded invoices</text>
          <text x="100" y="200" text-anchor="middle">web app, accountant</text>
          <text x="100" y="350" text-anchor="middle">entered by the customer</text>
          <text x="305" y="145" text-anchor="middle">intake address</text>
          <text x="305" y="280" text-anchor="middle">app, uploads, exports</text>
          <text x="305" y="380" text-anchor="middle">via a provider · future</text>
          <text x="510" y="216" text-anchor="middle">checks · workflow</text>
          <text x="800" y="78" text-anchor="middle">PDFs, scans and photos</text>
          <text x="800" y="170" text-anchor="middle">field normalising, explanations</text>
          <text x="800" y="262" text-anchor="middle">original invoices, exports</text>
          <text x="800" y="354" text-anchor="middle">invoices, ledger, suppliers, log</text>
        </g>
        <g stroke="#625e78" stroke-width="1.6" fill="none" marker-end="url(#ah)">
          <path d="M180 73 C200 73 200 122 218 122"/>
          <path d="M180 183 C200 183 200 258 218 258"/>
          <path d="M180 333 C450 333 510 300 510 228" stroke-dasharray="5 4"/>
          <path d="M390 128 C408 128 405 172 423 172"/>
          <path d="M390 262 C408 262 405 204 423 204"/>
          <path d="M423 220 C400 300 400 350 392 360" stroke-dasharray="5 4"/>
          <path d="M595 166 C618 166 618 61 638 61"/><path d="M595 178 C620 178 620 153 638 153"/><path d="M595 194 C620 194 620 245 638 245"/><path d="M595 210 C618 210 618 337 638 337"/>
        </g>
        <g fill="#4a3aa8" font-size="11" font-weight="700"><text x="20" y="492">All services: Proposed · Shaded: entered by the customer · Dashed: future link, not confirmed · Region to be confirmed</text></g>
      </svg>
    </figure>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Services</span><h2>What each service is for.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Proposed AWS services and their purpose</caption>
        <thead><tr><th scope="col">Service</th><th scope="col">Purpose in ${esc(c.name)}</th><th scope="col">Status</th></tr></thead>
        <tbody>${SERVICES.map(([s, p]) => `<tr><th scope="row">${esc(s)}</th><td>${esc(p)}</td><td>${badge('proposed')}</td></tr>`).join('')}</tbody>
      </table>
    </div>
    <p class="table-note">The first ${FROM_CONCEPT} services are the core of the plan. The rest cover email intake, the workflow, sign-in, encryption and monitoring. There is no connection to the NRS e-invoicing platform today. Whether ${esc(c.name)} can confirm IRNs directly, or must work through an accredited access point provider, is still to be checked against the NRS and NITDA guidelines.</p>
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">Design choices</span><h2>Why it's shaped this way.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('scale')}</div><h3>Rules decide, AI reads</h3><p>Whether an invoice passes is decided by fixed checks against your records and the VAT rate. AI reads documents and writes explanations; it doesn't decide what is safe to claim.</p></div>
      <div class="card reveal"><div class="ico">${icon('doc')}</div><h3>Every value keeps its source</h3><p>Each extracted value links back to the place on the original invoice it came from, so anyone can check the reading.</p></div>
      <div class="card reveal"><div class="ico">${icon('users')}</div><h3>The buyer's side</h3><p>${esc(c.name)} doesn't issue or transmit invoices, so it sits beside whichever e-invoicing provider a company already uses.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Open questions</span><h2>What we still have to prove.</h2></div>
    <div class="grid g-2">
      <div class="card"><h3>Reading accuracy</h3><p class="muted mb-0">Photos of paper invoices vary widely. How reliably real Nigerian invoices can be read hasn't been measured; pilots will measure it, with every reading checkable against the original.</p></div>
      <div class="card"><h3>Access and licensing</h3><p class="muted mb-0">Access point providers and system integrators are accredited. We need to confirm whether a checking tool needs accreditation, or should partner with an accredited provider.</p></div>
      <div class="card"><h3>Record-keeping</h3><p class="muted mb-0">Invoices carry supplier and tax data, so data-protection law and the archiving rules for e-invoices both apply. Both will be reviewed with advisers before pilots.</p></div>
      <div class="card"><h3>Hosting</h3><p class="muted mb-0">The AWS Region for customer data is not chosen yet.</p></div>
    </div>
  </div>
</section>

${ctaBand('Build it with us', 'We are looking for finance teams and accounting firms in Nigeria willing to compare our checks with their own on real supplier invoices.')}
`
});
