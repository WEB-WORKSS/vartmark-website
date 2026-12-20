// Shared layout, icons and product visuals for the Vartmark site build.
import { CUSTOMER, PERIOD, RATE, SUPPLIERS, FORMS, INVOICES, PAST, byId, freshState, flags, status, totals, supplierRows, statusChip, invoiceTable, flagList, scheduleRows, naira, nm } from './assets/js/model.js';

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------------- Icons ---------------- */
const P = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  minus: '<path d="M5 12h14"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  play: '<path d="M6 4l14 8-14 8z"/>',
  alert: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 3.1a4 4 0 0 1 0 7.8M22 21a7 7 0 0 0-4-6.3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  doc: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15v3M12 10v8M17 6v12"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3"/>',
  layers: '<path d="M12 3 2 8l10 5 10-5z"/><path d="m2 13 10 5 10-5M2 18l10 5 10-5" opacity=".9"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  factory: '<path d="M3 21V10l6 4V10l6 4V6l6-3v18z"/><path d="M7 17h2M12 17h2M17 17h2"/>',
  store: '<path d="M3 9l2-5h14l2 5M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM5 13v8h14v-8M10 21v-5h4v5"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 18h.01M12 18h4"/>',
  receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  inbox: '<path d="M3 13h5l2 3h4l2-3h5"/><path d="M5 5h14l2 8v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-6z"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M9 9h4.5a2 2 0 0 1 0 4H9V8M9 13h5a2 2 0 0 1 0 4H9v-4"/>',
  down: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  stamp: '<path d="M9 3h6v5l-1 3h5a1 1 0 0 1 1 1v4H4v-4a1 1 0 0 1 1-1h5L9 8z"/><path d="M5 20h14"/>'
};
export const icon = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n] || ''}</svg>`;

/* ---------------- Logo: an invoice with a check seal ---------------- */
export const LOGO_SVG = '<rect width="32" height="32" rx="8" fill="#1b1636"/><path d="M8 5.5h10.5l4.5 4.5v16.5H8z" fill="none" stroke="#c9c2f0" stroke-width="1.8" stroke-linejoin="round"/><path d="M11.3 11.5h6.5M11.3 15h4.5" stroke="#c9c2f0" stroke-width="1.8" stroke-linecap="round"/><circle cx="21.5" cy="21.5" r="6" fill="#1fae74" stroke="#1b1636" stroke-width="1.4"/><path d="M18.8 21.6l1.9 1.9 3.5-3.9" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>';
export function logoMark(size = 32) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true" focusable="false">${LOGO_SVG}</svg>`;
}
const wordmark = '<span class="wordmark">Vart<b>mark</b></span>';

/* ---------------- Badges & chips ---------------- */
const B = { now: ['badge-now', 'Available now'], dev: ['badge-dev', 'In development'], roadmap: ['badge-roadmap', 'Roadmap'], proposed: ['badge-proposed', 'Proposed'], sample: ['badge-sample', 'Sample data'] };
export const badge = (k, t) => `<span class="badge ${B[k][0]}">${t || B[k][1]}</span>`;
export const yes = (t = 'Yes') => `<span class="yes">${icon('check')}${t}</span>`;
export const no = (t = 'No') => `<span class="no">${icon('minus')}${t}</span>`;
export const part = (t) => `<span class="part">${icon('clock')}${t}</span>`;

/* ---------------- Navigation & layout ---------------- */
export const NAV = [['/product/', 'Product'], ['/how-it-works/', 'How it works'], ['/solutions/', 'Who it\'s for'], ['/technology/', 'Technology'], ['/security/', 'Security'], ['/pricing/', 'Pricing'], ['/about/', 'About'], ['/about/#team', 'Team']];

export const initials = (name) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
export function founderCards(c) {
  return `<div class="team">${c.founders.map((f) => `
    <article class="person">
      ${f.photo ? `<img src="${esc(f.photo)}" alt="${esc(f.name)}" width="84" height="84" loading="lazy">` : `<span class="initials" aria-hidden="true">${esc(initials(f.name))}</span>`}
      <h3>${esc(f.name)}</h3>
      <span class="role">${esc(f.title)}, ${esc(c.name)}</span>
      ${f.bio ? `<p>${esc(f.bio)}</p>` : ''}
      ${f.linkedin ? `<a class="arrow-link" href="${esc(f.linkedin)}" rel="noopener" target="_blank">LinkedIn profile</a>` : ''}
    </article>`).join('')}</div>`;
}
const founderLine = (c) => c.founders.map((f) => `<a href="/about/#team">${esc(f.name)}</a>${f.title && f.title !== 'Founder' ? `, ${esc(f.title)}` : ''}`).join('; ');

export function header(c, p) {
  return `<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}${wordmark}</a>
    <nav class="nav" aria-label="Main">
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu" aria-label="Open menu">${icon('menu', 'i-open')}${icon('x', 'i-close')}</button>
      <div class="nav-menu" id="nav-menu">
        <ul class="nav-links">${NAV.map(([h, l]) => `<li><a href="${h}"${p.path === h ? ' aria-current="page"' : ''}>${esc(l)}</a></li>`).join('')}</ul>
        <div class="nav-actions">
          <a class="nav-demo" href="/demo/"${p.path === '/demo/' ? ' aria-current="page"' : ''}>${icon('play')}Live demo</a>
          <a class="btn btn-primary btn-sm" href="/contact/">Join the pilot</a>
        </div>
      </div>
    </nav>
  </div>
</header>`;
}

export function footer(c) {
  const legal = c.legalName ? `${esc(c.legalName)}${c.registrationCountry ? `, registered in ${esc(c.registrationCountry)}` : ''}.` : '';
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}${wordmark}</a>
        <p>Claim every naira of input VAT. ${esc(c.name)} checks the invoices your suppliers send you against the e-invoicing rules, so your finance team knows which VAT is safe to claim before the return is filed. Starting in ${esc(c.firstMarket)}.</p>
        ${c.founders.length ? (c.founders.some((f) => /founder/i.test(f.title)) ? `<p>Founded in ${c.foundedYear} by ${founderLine(c)}.</p>` : `<p>Led by ${founderLine(c)}.</p>`) : ''}
        <p><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
        ${c.address ? `<p>${esc(c.address)}</p>` : ''}
        ${c.companyLinkedin ? `<p><a href="${esc(c.companyLinkedin)}" rel="noopener">LinkedIn</a></p>` : ''}
      </div>
      <div><h2>Product</h2><ul>
        <li><a href="/product/#invoice-capture">Invoice capture</a></li><li><a href="/product/#e-invoice-check">E-invoice check</a></li><li><a href="/product/#input-vat-ledger">Input-VAT ledger</a></li><li><a href="/product/#supplier-readiness">Supplier readiness</a></li><li><a href="/product/#accountant-export">Accountant export</a></li><li><a href="/demo/">Live demo</a></li></ul></div>
      <div><h2>For</h2><ul>
        <li><a href="/solutions/#distributors">Distributors</a></li><li><a href="/solutions/#manufacturers">Manufacturers</a></li><li><a href="/solutions/#retailers">Retailers</a></li><li><a href="/solutions/#accounting-firms">Accounting firms</a></li></ul></div>
      <div><h2>Company</h2><ul>
        <li><a href="/about/">About</a></li><li><a href="/about/#team">Team</a></li><li><a href="/security/">Security</a></li><li><a href="/technology/">Technology</a></li><li><a href="/pricing/">Pricing</a></li><li><a href="/contact/">Contact</a></li></ul></div>
    </div>
    <div class="footer-status">
      <p>${esc(c.name)} is in development and has no customers yet. It is not a tax adviser, an accredited access point provider or system integrator, and is not connected to or endorsed by the Nigeria Revenue Service (NRS) or NITDA. It does not issue invoices or file VAT returns; what you claim stays your decision and your adviser's. The demo runs on a fictional company, suppliers and invoices.</p>
      <p>© ${c.foundedYear} ${esc(c.name)}. ${legal} <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a></p>
    </div>
  </div>
</footer>`;
}

export function layout(c, p) {
  const site = `https://www.${c.domain}`;
  const url = site + p.path;
  const title = p.path === '/' ? p.title : `${p.title} | ${c.name}`;
  const org = {
    '@context': 'https://schema.org', '@type': 'Organization', name: c.name,
    ...(c.legalName ? { legalName: c.legalName } : {}),
    url: site + '/', logo: site + '/assets/img/logo-mark.svg', email: c.email, foundingDate: String(c.foundedYear),
    slogan: 'Claim every naira of input VAT.',
    description: 'Vartmark is building software for Nigerian companies that checks the invoices they receive from suppliers against the e-invoicing rules: it reads e-invoices, PDFs and photos, flags invoices without an IRN or with mismatched supplier, buyer or VAT details, keeps an input-VAT ledger by supplier and month, tracks which suppliers send validated e-invoices, and exports a clean schedule for the VAT return.',
    ...(c.founders.length ? { [c.founders.some((f) => /founder/i.test(f.title)) ? 'founder' : 'employee']: c.founders.map((f) => ({ '@type': 'Person', name: f.name, jobTitle: f.title, ...(f.linkedin ? { sameAs: [f.linkedin] } : {}) })) } : {}),
    ...(c.address ? { address: c.address } : {}),
    ...(c.companyLinkedin ? { sameAs: [c.companyLinkedin] } : {}),
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: c.email }]
  };
  const ld = [org];
  if (p.path === '/') ld.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: c.name, url: site + '/' });
  if (p.path !== '/' && !p.noindex) ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' }, { '@type': 'ListItem', position: 2, name: p.crumb || p.title, item: url }] });
  return `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(c.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site}/assets/img/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1b1636">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Figtree:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="/assets/css/site.css">
${p.styles || ''}
<script>document.documentElement.classList.remove('no-js')</script>
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header(c, p)}
<main id="main" tabindex="-1">
${p.body}
</main>
${footer(c)}
<script src="/assets/js/site.js" defer></script>
${p.scripts || ''}
</body>
</html>
`;
}

export function ctaBand(title = 'Check next month\'s supplier invoices with us', text = 'We are looking for finance teams at Nigerian medium-sized companies, and the accounting firms that file VAT for them, to run our checks on real invoices and tell us what we miss.') {
  return `<section class="section-tight"><div class="container">
  <div class="cta reveal">
    <div><h2>${title}</h2><p>${text}</p></div>
    <div class="btn-row"><a class="btn btn-accent" href="/contact/">Join the pilot ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/demo/">Try the live demo</a></div>
  </div>
</div></section>`;
}

/* ---------------- Visuals (computed from the demo model) ---------------- */
const ST = freshState();
const mock = (title, lbl, body) => `<div class="mock" role="img" aria-label="${esc(lbl)}"><div class="mock-bar"><span class="mock-title">${title}</span><span class="tag">Demo data</span></div><div class="mock-body">${body}</div></div>`;
const invHead = (v) => `<div class="site-head"><span class="site-no">${v.id}</span><div><b>${esc(SUPPLIERS[v.sup].name)}, ${esc(v.no)}</b><span class="reg">${FORMS[v.form]} · ${v.date} · VAT ${naira(v.vat)}</span></div></div>`;

export function counts() {
  const t = totals(ST);
  return { t, rows: INVOICES.map((v) => ({ v, fs: flags(v, ST), s: status(v, ST) })) };
}

export function heroCard() {
  const { t, rows } = counts();
  const top = rows.filter((r) => r.s !== 'safe').slice(0, 5);
  return mock(`${CUSTOMER.name} · ${PERIOD} input VAT`, `Sample check of ${INVOICES.length} fictional supplier invoices with ${naira(t.vat)} of VAT: ${naira(t.safe)} safe to claim, ${naira(t.risk)} at risk on ${t.nRisk} invoices, ${naira(t.review)} to review.`,
    `<div class="counts"><div class="c-n"><b>${nm(t.vat)}</b><span>VAT, ${INVOICES.length} invoices</span></div><div class="c-r"><b>${nm(t.risk)}</b><span>at risk</span></div><div class="c-g"><b>${nm(t.safe)}</b><span>safe to claim</span></div></div>
    <ul class="site-list">${top.map(({ v, fs, s }) => `<li><span><b>${v.id} · ${esc(SUPPLIERS[v.sup].name)}</b><span class="meta">${esc(fs[0].title)}</span></span><span class="num">${naira(v.vat)}</span>${statusChip(s)}</li>`).join('')}</ul>
    <p class="small muted" style="margin:10px 0 0">Fictional company, suppliers and invoices.</p>`);
}

export function invoiceVisual(id) {
  const v = byId(id);
  return mock('Invoice, as read and checked', `Sample invoice ${v.id} from a fictional supplier, ${FORMS[v.form].toLowerCase()}, with VAT of ${naira(v.vat)}: ${flags(v, ST).map((f) => f.title).join('; ') || 'all checks pass'}.`,
    `${invHead(v)}${invoiceTable(v)}<div class="mt-1">${flagList(v, ST)}</div>`);
}

export function ledgerVisual() {
  const t = totals(ST);
  return mock('Input-VAT ledger', `Sample input-VAT ledger by month: two filed months and ${PERIOD}, with ${naira(t.safe)} safe to claim out of ${naira(t.vat)}.`,
    `<table class="ledger cost"><caption class="sr-only">Sample input VAT by month</caption><thead><tr><th scope="col">Month</th><th scope="col">Safe · on invoices</th></tr></thead><tbody>
      ${PAST.map((p) => `<tr><th scope="row">${p.month}<span class="reg">Filed · ${p.n} invoices</span></th><td>${naira(p.claimed)} · ${naira(p.vat)}</td></tr>`).join('')}
      <tr class="flag"><th scope="row">${PERIOD}<span class="reg">Open · ${naira(t.risk)} at risk, ${naira(t.review)} to review</span></th><td>${naira(t.safe)} · ${naira(t.vat)}</td></tr>
    </tbody></table>`);
}

export function supplierVisual() {
  const rows = supplierRows(ST);
  return mock('Supplier readiness', `Sample tracker of ${rows.length} fictional suppliers: ${rows.filter((r) => r.ready === 'ready').length} send validated e-invoices, ${rows.filter((r) => r.ready === 'mixed').length} are switching and ${rows.filter((r) => r.ready === 'notready').length} still send PDFs or paper.`,
    `<table class="ledger cost"><caption class="sr-only">Sample supplier readiness</caption><thead><tr><th scope="col">Supplier · invoices with IRN</th><th scope="col">Readiness</th></tr></thead><tbody>${rows.map((r) => `<tr class="${r.ready === 'notready' ? 'flag' : ''}"><th scope="row">${esc(r.s.name)}<span class="reg">${r.withIrn} of ${r.inv.length} with an IRN · VAT ${naira(r.vat)}</span></th><td>${statusChip(r.ready)}</td></tr>`).join('')}</tbody></table>`);
}

export function exportVisual() {
  const rows = scheduleRows(ST), t = totals(ST);
  return mock('Schedule for your accountant', `Sample input-VAT schedule for ${PERIOD}: ${rows.length} invoices that are safe to claim, ${naira(t.safe)} of VAT, ready to export.`,
    `<table class="ledger cost"><caption class="sr-only">Sample input-VAT schedule</caption><thead><tr><th scope="col">Supplier · invoice · IRN</th><th scope="col">VAT claimed</th></tr></thead><tbody>${rows.map(({ v, s, claim }) => `<tr><th scope="row">${esc(s.name)}<span class="reg">${esc(v.no)} · ${esc(v.irn)}</span></th><td>${naira(claim)}</td></tr>`).join('')}
      <tr><th scope="row"><b>Total, ${rows.length} invoices</b></th><td><b>${naira(t.safe)}</b></td></tr></tbody></table>
    <p class="small muted" style="margin:10px 0 0">${icon('down')} CSV or spreadsheet; links to accounting software are on the roadmap.</p>`);
}

export { CUSTOMER, PERIOD, RATE, SUPPLIERS, INVOICES, naira, nm };
