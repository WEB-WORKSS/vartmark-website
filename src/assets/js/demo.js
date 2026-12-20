// Vartmark in-browser demo. Runs entirely on sample data from model.js.
// No invoice is read, no AI runs, nothing is checked with the NRS or sent to a supplier. State lives in localStorage only.
import { CUSTOMER, PERIOD, TODAY, RATE, SUPPLIERS, FORMS, INVOICES, PAST, byId, label, freshState, flags, cleared, openFlags, status, claimable, totals, supplierRows, statusChip, invoiceTable, draftRequest, draftNote, scheduleRows, scheduleCsv, expectedVat, naira, nm } from './model.js';

const KEY = 'vartmark-demo-v1';
const app = document.getElementById('demo-app');
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const sv = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${p}</svg>`;
const ICON = {
  back: sv('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  check: sv('<path d="M20 6 9 17l-5-5"/>'),
  doc: sv('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>'),
  alert: sv('<path d="M12 3 2 21h20z"/><path d="M12 10v5M12 18h.01"/>'),
  coin: sv('<circle cx="12" cy="12" r="9"/><path d="M9 9h4.5a2 2 0 0 1 0 4H9V8M9 13h5a2 2 0 0 1 0 4H9v-4"/>'),
  users: sv('<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 3.1a4 4 0 0 1 0 7.8M22 21a7 7 0 0 0-4-6.3"/>'),
  down: sv('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>')
};
const REASONS_BY = {
  noirn: ['Supplier reissued it as a validated e-invoice', 'Tax adviser confirmed it can be claimed'],
  nostamp: ['Supplier sent the stamped copy', 'IRN confirmed through our access point provider'],
  tin: ['Supplier reissued it with the correct TIN', 'Supplier confirmed its TIN in writing'],
  buyertin: ['Supplier reissued it with our TIN', 'Tax adviser confirmed it can be claimed'],
  vatcalc: ['Claim only the correct 7.5%', 'Supplier issued a credit note', 'Tax adviser accepted it in writing'],
  total: ['Typing error: net and VAT are correct', 'Supplier sent a corrected copy'],
  dup: ['Not a duplicate: supplier confirmed two separate supplies']
};
const keyOf = (fid) => fid.split('-').slice(1).join('-');
const reasonsFor = (fid) => REASONS_BY[keyOf(fid)] || ['Checked and accepted'];
const EXCLUDE = ['Duplicate of another invoice', 'Not for business use', 'Supplier is not VAT-registered'];
const FILTERS = [['all', 'All'], ['risk', 'At risk'], ['review', 'To review'], ['safe', 'Safe to claim'], ['held', 'Held or excluded']];

/* ---------------- State ---------------- */
let st = load();
let flash = null;
let filter = 'all';
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return { ...freshState(), ...s }; } catch (e) { /* ignore */ }
  return { v: 1, ...freshState() };
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* ignore */ } }
function say(msg, bad = false) { flash = { msg, bad }; }
const flashHtml = () => (flash ? `<p class="flash${flash.bad ? ' bad' : ''}" role="status">${esc(flash.msg)}</p>` : '');
function record(ref, what) {
  st.clock = (st.clock || 0) + 1;
  const m = 9 * 60 + st.clock * 4, hh = String(Math.floor(m / 60) % 24).padStart(2, '0'), mm = String(m % 60).padStart(2, '0');
  st.log.push({ t: `18 Dec 2026, ${hh}:${mm}`, ref, what: `${what} (Finance officer, demo)` });
}

/* ---------------- Routing ---------------- */
function route() {
  const [view, id] = location.hash.replace(/^#\/?/, '').split('/');
  if (view === 'invoice' && byId(id)) return { view: 'invoice', id };
  if (['suppliers', 'ledger'].includes(view)) return { view };
  return { view: 'invoices' };
}

/* ---------------- Shared pieces ---------------- */
function tabs(r) {
  const risk = INVOICES.filter((v) => status(v, st) === 'risk').length;
  const t = (hash, text, on, n, what) => `<a href="${hash}"${on ? ' aria-current="page"' : ''}>${text}${n ? `<span class="count" aria-label="${n} ${what}">${n}</span>` : ''}</a>`;
  return `<div class="demo-top"><nav class="demo-tabs" aria-label="Demo views">${t('#/invoices', 'Invoices', r.view === 'invoices' || r.view === 'invoice', risk, 'at risk')}${t('#/suppliers', 'Suppliers', r.view === 'suppliers', 0)}${t('#/ledger', 'VAT ledger', r.view === 'ledger', 0)}</nav>
    <button class="btn btn-line btn-sm" type="button" data-act="reset">Reset demo</button></div>`;
}
function settings() {
  const opt = [['fail', 'At risk'], ['review', 'To review']];
  return `<div class="card settings" aria-label="Your settings">
    <div class="set"><span class="lbl" id="s-irn-l">Invoices with no IRN count as</span><div class="seg-btns" role="group" aria-labelledby="s-irn-l">${opt.map(([k, t]) => `<button type="button" class="btn btn-line btn-sm" data-noirn="${k}" aria-pressed="${st.noirn === k}">${t}</button>`).join('')}</div></div>
    <p class="small muted set-note">A sample setting. How to treat paper and PDF invoices during the switch to e-invoicing is a question for your tax adviser; ${'Vartmark'} lets you set it. Today in the demo is ${TODAY}.</p>
  </div>`;
}

/* ---------------- Views ---------------- */
function viewInvoices() {
  const tt = totals(st);
  const match = (s) => filter === 'all' || s === filter || (filter === 'held' && (s === 'held' || s === 'excluded'));
  const rows = INVOICES.filter((v) => match(status(v, st)));
  return `<div class="demo-head"><div><h2 class="demo-h" tabindex="-1">${CUSTOMER.name} · ${PERIOD} purchases</h2><p class="muted">${CUSTOMER.name} (fictional) is a ${CUSTOMER.what} in ${CUSTOMER.where} with ${CUSTOMER.turnover} turnover, a medium taxpayer. Twelve supplier invoices from ${PERIOD} are waiting to be checked before the month's VAT return.</p></div></div>
    ${flashHtml()}
    ${settings()}
    <div class="kpis"><div class="kpi good"><span class="k">Safe to claim</span><b>${naira(tt.safe)}</b><span>${tt.nSafe} invoice${tt.nSafe === 1 ? '' : 's'}</span></div><div class="kpi alert"><span class="k">At risk</span><b>${naira(tt.risk)}</b><span>${tt.nRisk} invoice${tt.nRisk === 1 ? '' : 's'}</span></div><div class="kpi warn"><span class="k">To review</span><b>${naira(tt.review)}</b><span>${tt.nReview} invoice${tt.nReview === 1 ? '' : 's'}</span></div><div class="kpi"><span class="k">Held or excluded</span><b>${naira(tt.held)}</b><span>out of this month's claim</span></div></div>
    <div class="card flush"><div class="card-h"><h3>Invoices received</h3><div class="seg-btns" role="group" aria-label="Show">${FILTERS.map(([k, t]) => `<button type="button" class="btn btn-line btn-sm" data-filter="${k}" aria-pressed="${filter === k}">${t}</button>`).join('')}</div></div><div class="scroll"><table class="dtable"><caption class="sr-only">Sample supplier invoices for ${PERIOD} with their status</caption>
      <thead><tr><th scope="col">Invoice</th><th scope="col">Supplier</th><th scope="col">Received as</th><th scope="col" class="num">VAT</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Open</span></th></tr></thead>
      <tbody>${rows.length ? rows.map((v) => { const s = status(v, st); return `<tr${s === 'risk' ? ' class="on"' : ''}><th scope="row">${v.id} · ${esc(v.no)}<span class="reg">${v.date}</span></th><td>${esc(SUPPLIERS[v.sup].name)}<span class="reg">${esc(v.what)}</span></td><td>${FORMS[v.form]}<span class="reg mono">${v.irn ? 'IRN shown' : 'No IRN'}</span></td><td class="num">${naira(v.vat)}</td><td>${statusChip(s)}</td><td><a class="btn btn-line btn-sm" href="#/invoice/${v.id}">Open<span class="sr-only"> ${v.id}</span></a></td></tr>`; }).join('') : `<tr><td colspan="6" class="muted">No invoices in this group.</td></tr>`}</tbody></table></div></div>`;
}

function findingActions(v) {
  const fs = flags(v, st), done = ['held', 'excluded'].includes(status(v, st));
  if (!fs.length) return `<ul class="alerts"><li class="closed"><span><b class="t">All checks pass</b><span class="meta">IRN, stamp, both TINs, VAT rate and totals all match.</span></span>${statusChip('pass')}</li></ul>`;
  return `<ul class="alerts">${fs.map((f) => {
    const c = cleared(st, f.id);
    let act;
    if (c) act = `<span class="txt"><span class="done">${ICON.check}Cleared: ${esc(c.reason)}.</span>${done ? '' : ` <button class="btn btn-line btn-sm" type="button" data-undo="${f.id}">Undo</button>`}</span>`;
    else if (done) act = '';
    else act = `<span class="txt"><span class="btn-row"><label class="sr-only" for="r-${f.id}">Reason for clearing</label><select class="btn btn-line btn-sm" id="r-${f.id}">${reasonsFor(f.id).map((r) => `<option>${esc(r === 'Claim only the correct 7.5%' ? `${r} (${naira(expectedVat(v))})` : r)}</option>`).join('')}</select><button class="btn btn-line btn-sm" type="button" data-clear="${f.id}">Clear with this reason</button></span></span>`;
    return `<li class="${c ? 'closed' : f.level === 'fail' ? 'high' : 'medium'}"><span><b class="t">${esc(f.title)}</b><span class="meta">${esc(f.basis)}</span></span>${statusChip(c ? 'cleared' : f.level === 'fail' ? 'fail' : 'freview')}<span class="txt">${esc(f.text)}</span>${act}</li>`;
  }).join('')}</ul>`;
}

function decisionCard(v) {
  const s = status(v, st), saved = st.status[v.id], open = openFlags(v, st);
  const excl = `<div class="btn-row mt-1"><label class="sr-only" for="x-${v.id}">Reason for excluding</label><select class="btn btn-line btn-sm" id="x-${v.id}">${EXCLUDE.map((r) => `<option>${esc(r)}</option>`).join('')}</select><button class="btn btn-line btn-sm" type="button" data-exclude="${v.id}">Exclude from claim</button></div>`;
  if (s === 'held') return `<p class="small"><span class="done">${ICON.check}Held for a corrected invoice.</span> Its VAT of ${naira(v.vat)} stays out of the ${PERIOD} claim until the correction arrives. Draft request for you to send (nothing is sent from the demo):</p><pre class="letter">${esc(draftRequest(v, st))}</pre><div class="btn-row mt-1"><button class="btn btn-line btn-sm" type="button" data-reopen="${v.id}">Undo hold</button></div>`;
  if (s === 'excluded') return `<p class="small"><span class="done">${ICON.check}Excluded: ${esc(saved.reason)}.</span> Its VAT of ${naira(v.vat)} is not claimed.</p><button class="btn btn-line btn-sm" type="button" data-reopen="${v.id}">Undo exclusion</button>`;
  if (s === 'safe') {
    const c = claimable(v, st);
    return `<p class="small"><span class="done">${ICON.check}Safe to claim.</span> ${naira(c)} of VAT goes into the ${PERIOD} input-VAT schedule${c !== v.vat ? ` (the invoice shows ${naira(v.vat)})` : ''}.</p><p class="small mb-0"><a class="arrow-link" href="#/ledger">See the VAT ledger</a></p>${excl}`;
  }
  return `<p class="small">${open.length} open finding${open.length > 1 ? 's' : ''}. Clear ${open.length > 1 ? 'them' : 'it'} with a reason, hold the invoice until the supplier corrects it, or exclude it. Its VAT of ${naira(v.vat)} is not counted as safe while a finding is open.</p><div class="btn-row"><button class="btn btn-primary btn-sm" type="button" data-hold="${v.id}">Hold and draft a request</button></div>${excl}`;
}

function viewInvoice(id) {
  const v = byId(id), i = INVOICES.indexOf(v), s = status(v, st), sup = SUPPLIERS[v.sup];
  const prev = INVOICES[(i + INVOICES.length - 1) % INVOICES.length], next = INVOICES[(i + 1) % INVOICES.length];
  return `<div class="demo-head"><a class="arrow-back" href="#/invoices">${ICON.back}Invoices</a><div class="btn-row"><a class="btn btn-line btn-sm" href="#/invoice/${prev.id}">Previous invoice</a><a class="btn btn-line btn-sm" href="#/invoice/${next.id}">Next invoice</a></div></div>
    ${flashHtml()}
    <div class="site-title"><span class="site-no">${v.id}</span><div><h2 class="demo-h" tabindex="-1">${esc(sup.name)}, ${esc(v.no)}</h2><p class="muted">${esc(v.what)} · dated ${v.date} 2026 · ${naira(v.total)} including VAT of ${naira(v.vat)}</p></div>${statusChip(s)}</div>
    <div class="demo-grid">
      <div class="col">
        <div class="card"><h3>${ICON.doc} Invoice as read</h3><p class="small muted">Pre-set for the demo. In the product, read from the e-invoice, the PDF or a photo, then checked against your supplier records and the ${RATE}% VAT rate.</p>${invoiceTable(v)}</div>
      </div>
      <div class="col">
        <div class="card"><h3>${ICON.alert} Findings</h3><p class="small muted">Vartmark's own checks on sample data. Clear a finding only with a reason; it stays on the record.</p>${findingActions(v)}</div>
        <div class="card"><h3>${ICON.coin} Claim decision</h3>${decisionCard(v)}</div>
      </div>
    </div>`;
}

function viewSuppliers() {
  const rows = supplierRows(st);
  const n = (k) => rows.filter((r) => r.ready === k).length;
  const drafted = rows.filter((r) => st.notes[r.k]);
  return `<div class="demo-head"><div><h2 class="demo-h" tabindex="-1">Supplier readiness</h2><p class="muted">Which suppliers already send validated e-invoices with an IRN, and which still send PDFs or paper. ${n('ready')} of ${rows.length} are ready, ${n('mixed')} ${n('mixed') === 1 ? 'is' : 'are'} switching and ${n('notready')} ${n('notready') === 1 ? 'is' : 'are'} not ready.</p></div></div>
    ${flashHtml()}
    <div class="card flush"><div class="card-h"><h3>Suppliers, ${PERIOD}</h3></div><div class="scroll"><table class="dtable"><caption class="sr-only">Sample suppliers and how they send invoices</caption>
      <thead><tr><th scope="col">Supplier</th><th scope="col">Invoices with an IRN</th><th scope="col" class="num">VAT</th><th scope="col" class="num">Not yet safe</th><th scope="col">Readiness</th><th scope="col"><span class="sr-only">Action</span></th></tr></thead>
      <tbody>${rows.map((r) => `<tr${r.ready === 'notready' ? ' class="on"' : ''}><th scope="row">${esc(r.s.name)}<span class="reg mono">TIN ${r.s.tin}</span></th><td>${r.withIrn} of ${r.inv.length}<span class="reg">${r.inv.map((v) => v.id).join(', ')}</span></td><td class="num">${naira(r.vat)}</td><td class="num">${r.notSafe ? naira(r.notSafe) : '–'}</td><td>${statusChip(r.ready)}</td><td>${r.ready === 'ready' ? '' : st.notes[r.k] ? `<button class="btn btn-line btn-sm" type="button" data-unnote="${r.k}">Remove draft<span class="sr-only"> for ${esc(r.s.name)}</span></button>` : `<button class="btn btn-line btn-sm" type="button" data-note="${r.k}">Draft a note<span class="sr-only"> to ${esc(r.s.name)}</span></button>`}</td></tr>`).join('')}</tbody></table></div></div>
    ${drafted.length ? drafted.map((r) => `<div class="card"><h3>${ICON.users} Draft to ${esc(r.s.name)}</h3><p class="small muted">For you to send from your own email. Nothing is sent from the demo.</p><pre class="letter">${esc(draftNote(r.k))}</pre></div>`).join('') : `<p class="small muted">Draft a note to a supplier that isn't ready, asking it to send e-invoices from now on.</p>`}`;
}

function viewLedger() {
  const tt = totals(st), sched = scheduleRows(st), rows = supplierRows(st);
  const log = st.log.slice().reverse();
  return `<div class="demo-head"><div><h2 class="demo-h" tabindex="-1">Input-VAT ledger</h2><p class="muted">What is safe to claim, by month and by supplier, and the schedule for your accountant. Earlier months are pre-set sample figures.</p></div></div>
    ${flashHtml()}
    <div class="card flush"><div class="card-h"><h3>By month</h3></div><div class="scroll"><table class="dtable"><caption class="sr-only">Sample input VAT by month</caption>
      <thead><tr><th scope="col">Month</th><th scope="col" class="num">Invoices</th><th scope="col" class="num">VAT on invoices</th><th scope="col" class="num">Safe to claim</th><th scope="col" class="num">Not claimed</th><th scope="col">Status</th></tr></thead>
      <tbody>${PAST.map((p) => `<tr><th scope="row">${p.month}</th><td class="num">${p.n}</td><td class="num">${naira(p.vat)}</td><td class="num">${naira(p.claimed)}</td><td class="num">${naira(p.vat - p.claimed)}</td><td>${statusChip('filed')}</td></tr>`).join('')}
      <tr class="on"><th scope="row">${PERIOD}</th><td class="num">${tt.n}</td><td class="num">${naira(tt.vat)}</td><td class="num">${naira(tt.safe)}</td><td class="num">${naira(tt.vat - tt.safe)}</td><td>${statusChip(tt.nRisk || tt.nReview ? 'review' : 'safe')}</td></tr></tbody></table></div></div>
    <div class="card flush"><div class="card-h"><h3>${PERIOD}, by supplier</h3></div><div class="scroll"><table class="dtable"><caption class="sr-only">Sample input VAT by supplier for ${PERIOD}</caption>
      <thead><tr><th scope="col">Supplier</th><th scope="col" class="num">VAT on invoices</th><th scope="col" class="num">Safe to claim</th><th scope="col" class="num">Not yet safe</th></tr></thead>
      <tbody>${rows.map((r) => `<tr><th scope="row">${esc(r.s.name)}</th><td class="num">${naira(r.vat)}</td><td class="num">${naira(r.safe)}</td><td class="num">${r.notSafe ? naira(r.notSafe) : '–'}</td></tr>`).join('')}</tbody></table></div></div>
    <div class="card"><h3>${ICON.down} Schedule for your accountant</h3><p class="small muted">The invoices that are safe to claim for ${PERIOD}: ${sched.length} invoice${sched.length === 1 ? '' : 's'}, ${naira(tt.safe)} of VAT. The file is made in your browser from the sample data.</p>
      <div class="scroll"><table class="dtable"><caption class="sr-only">Input-VAT schedule for ${PERIOD}</caption><thead><tr><th scope="col">Supplier</th><th scope="col">Invoice · IRN</th><th scope="col" class="num">VAT claimed</th></tr></thead>
      <tbody>${sched.length ? sched.map(({ v, s, claim }) => `<tr><th scope="row">${esc(s.name)}<span class="reg mono">TIN ${esc(v.supTin)}</span></th><td>${esc(v.no)}<span class="reg mono">${esc(v.irn || 'no IRN')}</span></td><td class="num">${naira(claim)}</td></tr>`).join('') : '<tr><td colspan="3" class="muted">Nothing is safe to claim yet.</td></tr>'}</tbody></table></div>
      <div class="btn-row mt-1"><button class="btn btn-primary btn-sm" type="button" data-act="csv"${sched.length ? '' : ' disabled'}>Download CSV</button></div></div>
    <div class="card"><h3>${ICON.doc} Activity</h3><ul class="checklist acts">${log.map((x) => `<li><span><b>${esc(x.t)} · ${esc(x.ref)}</b>${esc(x.what)}</span></li>`).join('')}</ul></div>`;
}

/* ---------------- Render & events ---------------- */
function render(focus) {
  const r = route();
  const body = r.view === 'invoice' ? viewInvoice(r.id) : r.view === 'suppliers' ? viewSuppliers() : r.view === 'ledger' ? viewLedger() : viewInvoices();
  app.innerHTML = `${tabs(r)}<div class="demo-body">${body}</div>`;
  flash = null;
  if (focus) { const h = app.querySelector('.demo-h'); if (h) h.focus({ preventScroll: true }); const top = app.getBoundingClientRect().top; if (top < 0 || top > window.innerHeight * 0.6) app.scrollIntoView({ block: 'start' }); }
}
const keepFocus = (sel) => { const el = app.querySelector(sel); if (el) el.focus(); };
const invOf = (fid) => byId(fid.split('-')[0]);

app.addEventListener('click', (e) => {
  const t = e.target.closest('button');
  if (!t) return;
  const ds = t.dataset;
  if (ds.act === 'reset') { st = { v: 1, ...freshState() }; filter = 'all'; save(); say('Demo reset. Findings, decisions, drafts and settings are back to the start.'); render(true); return; }
  if (ds.act === 'csv') {
    const blob = new Blob([scheduleCsv(st)], { type: 'text/csv;charset=utf-8' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'vartmark-demo-input-vat-november-2026.csv'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    record('Ledger', `Schedule downloaded: ${scheduleRows(st).length} invoices, ${naira(totals(st).safe)} of VAT`); save(); say('CSV made in your browser from the sample data.'); render(); keepFocus('[data-act="csv"]'); return;
  }
  if (ds.noirn) { st.noirn = ds.noirn; save(); say(`Invoices with no IRN now count as ${ds.noirn === 'fail' ? 'at risk' : 'to review'}.`); render(); keepFocus(`[data-noirn="${ds.noirn}"]`); return; }
  if (ds.filter) { filter = ds.filter; render(); keepFocus(`[data-filter="${ds.filter}"]`); return; }
  if (ds.clear) {
    const sel = app.querySelector(`#r-${CSS.escape(ds.clear)}`), v = invOf(ds.clear);
    const reason = sel ? sel.value : reasonsFor(ds.clear)[0], adjust = keyOf(ds.clear) === 'vatcalc' && (reason.startsWith('Claim only') || reason.startsWith('Supplier issued a credit note'));
    const f = flags(v, st).find((x) => x.id === ds.clear);
    st.decisions[ds.clear] = { reason, adjust }; record(v.id, `Finding cleared: ${f ? f.title : ds.clear}. Reason: ${reason}`); save();
    say(`Finding cleared on ${v.id}. The reason is kept on the record.`); render(true); return;
  }
  if (ds.undo) { const v = invOf(ds.undo); delete st.decisions[ds.undo]; record(v.id, 'Clearing undone; the finding is open again'); save(); say('Undone. The finding is open again.'); render(true); return; }
  if (ds.hold) { const v = byId(ds.hold); st.status[v.id] = { s: 'held' }; record(v.id, `Held for a corrected invoice: ${label(v)}. Request drafted, not sent`); save(); say(`${v.id} held. A draft request to ${SUPPLIERS[v.sup].name} is below; nothing was sent.`); render(true); return; }
  if (ds.exclude) {
    const v = byId(ds.exclude), sel = app.querySelector(`#x-${CSS.escape(v.id)}`), reason = sel ? sel.value : EXCLUDE[0];
    st.status[v.id] = { s: 'excluded', reason }; record(v.id, `Excluded from the claim: ${reason}`); save(); say(`${v.id} excluded from the ${PERIOD} claim.`); render(true); return;
  }
  if (ds.reopen) { const v = byId(ds.reopen); delete st.status[v.id]; record(v.id, 'Decision undone; invoice reopened'); save(); say(`${v.id} reopened.`); render(true); return; }
  if (ds.note) { st.notes[ds.note] = true; record('Suppliers', `Readiness note drafted for ${SUPPLIERS[ds.note].name}, not sent`); save(); say(`Draft note to ${SUPPLIERS[ds.note].name} is below. Nothing was sent.`); render(); keepFocus(`[data-unnote="${ds.note}"]`); return; }
  if (ds.unnote) { delete st.notes[ds.unnote]; save(); say('Draft removed.'); render(); keepFocus(`[data-note="${ds.unnote}"]`); }
});

window.addEventListener('hashchange', () => render(true));
render(false);
