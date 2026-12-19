import { esc } from '../lib.mjs';
import { LEGAL_UPDATED } from './privacy.mjs';

export default (c) => {
  const who = c.legalName ? `${esc(c.legalName)} (“${esc(c.name)}”, “we”, “us”)` : `${esc(c.name)} (“we”, “us”)`;
  let n = 0;
  const h = (id, t) => `<h2 id="${id}">${++n}. ${t}</h2>`;
  return {
    path: '/terms/',
    title: 'Terms of Service',
    crumb: 'Terms of Service',
    description: `Terms for using the ${c.name} website and its in-browser demo at www.${c.domain}, including that ${c.name} checks invoices, is not a tax adviser, and leaves every decision about what to claim to the customer.`,
    body: `
<section class="page-hero" style="padding-bottom:24px">
  <div class="container narrow">
    <span class="label">Legal</span>
    <h1>Terms of Service</h1>
    <p class="muted">Last updated ${LEGAL_UPDATED}</p>
  </div>
</section>
<section class="section-tight" style="padding-top:0">
  <div class="container narrow prose">
    ${h('about', 'About these terms')}
    <p>These terms govern your use of the website at www.${esc(c.domain)}, including its interactive demo, operated by ${who}. By using the website you agree to them. If you do not agree, please do not use the website.</p>
    <p>The ${esc(c.name)} service is in development: it has no customers, and nothing is offered for sale through this website. Any pilot or paid service will be covered by a separate written agreement, which will take precedence over these terms for that use. Nothing on this website is legal, tax, regulatory, financial or investment advice.</p>

    ${h('use', 'Using the website')}
    <p>You may browse the website and use the demo for your own information and to evaluate ${esc(c.name)}. You agree not to:</p>
    <ul>
      <li>use the website in a way that breaks the law or infringes anyone's rights;</li>
      <li>try to gain unauthorised access to the website or the systems behind it, or disrupt them;</li>
      <li>send spam, malicious code or false information through the contact form;</li>
      <li>copy, scrape or republish substantial parts of the website without our permission.</li>
    </ul>

    ${h('demo', 'The demo')}
    <p>The demo at <a href="/demo/">/demo</a> runs in your browser on fictional sample data. Its company, suppliers, TINs, invoice numbers, IRNs, amounts and earlier months are fictional, and Nigerian place names are used only for setting. Its checks are sample rules, not the text of any law or guideline. No invoice is read, no AI is used and nothing is checked with the NRS: results come from fixed rules. Nothing is sent to any supplier or anyone else. Do not rely on the demo for any decision about real invoices or VAT.</p>

    ${h('not-advice', 'Invoice checks, not tax advice')}
    <p>${esc(c.name)} is being built to read the invoices a company receives from its suppliers, check them for e-invoice markers and consistency with the customer's own records, keep a ledger of input VAT and export a schedule. Its checks depend on the invoices and records you provide, invoices can be misread, and the presence of an IRN or stamp on an invoice does not by itself confirm that it was cleared. ${esc(c.name)} is not a tax adviser, an accredited access point provider or system integrator, or a regulator, is not connected to or endorsed by the Nigeria Revenue Service or NITDA, does not issue invoices or file returns, and does not certify that any invoice or claim is compliant. Every decision about what to claim remains with the customer and its advisers. The agreement for any pilot or paid service will set this out in full.</p>

    ${h('info', 'Information on the website')}
    <p>We work to keep the website accurate. Product descriptions show the stage of each feature (available, in development or roadmap), and features in development or on the roadmap may change or may not be released. Prices shown are proposed, are not an offer, and may change. Industry figures are published estimates by third parties and are linked to their sources.</p>
    <p>The website is provided “as is”. To the extent the law allows, we make no warranties that it will be uninterrupted, error-free or fit for a particular purpose.</p>

    ${h('ip', 'Intellectual property')}
    <p>The website, including its text, design, logo, illustrations and code, belongs to ${esc(c.legalName || c.name)} or its licensors. “${esc(c.name)}” and the ${esc(c.name)} logo are our brand. Nothing in these terms gives you a right to use them without our written permission.</p>
    <p>Other names mentioned on the website, including Amazon Web Services product names, news organisations, professional firms, regulators and government bodies, belong to their respective owners. Mentioning them does not imply any partnership with or endorsement by those organisations.</p>

    ${h('links', 'Links to other websites')}
    <p>The website links to third-party websites, such as news sources for industry figures. We are not responsible for their content or practices.</p>

    ${h('liability', 'Limitation of liability')}
    <p>To the extent the law allows, we are not liable for any indirect or consequential loss, or for loss of profit, revenue or data, arising from your use of the website or the demo. Nothing in these terms limits liability that cannot be limited by law.</p>

    ${h('privacy', 'Privacy')}
    <p>Our <a href="/privacy/">Privacy Policy</a> explains how we handle personal data you send us through the website.</p>

    ${h('changes', 'Changes to these terms')}
    <p>We may update these terms. The date at the top shows the latest version. Continuing to use the website after a change means you accept the updated terms.</p>

    ${c.registrationCountry ? `${h('law', 'Governing law')}<p>These terms are governed by the laws of ${esc(c.registrationCountry)}, and its courts have jurisdiction over any dispute arising from them.</p>` : ''}

    ${h('contact', 'Contact')}
    <p>Questions about these terms: <a href="mailto:${esc(c.email)}">${esc(c.email)}</a>.${c.address ? ` Post: ${esc(c.legalName || c.name)}, ${esc(c.address)}.` : ''}</p>
  </div>
</section>
`
  };
};
