// Vartmark sample data and checks, shared by the build (page visuals) and the in-browser demo.
// Everything here is fictional: the buyer, the suppliers, their TINs, invoice numbers, IRNs,
// amounts and the earlier months' figures. The IRNs are made up and do not follow the real format.
// The checks are Vartmark's own rules for the demo, not the text of any law or NRS guideline.
// No invoice is read, no AI runs, nothing is checked with the NRS, and nothing is sent to a supplier.

export const CUSTOMER = { name: 'Coastline Distributors', short: 'Coastline', tin: '21874509-0001', what: 'drinks and household goods distributor', where: 'Ikeja, Lagos', turnover: '₦3.2bn' };
export const PERIOD = 'November 2026';
export const TODAY = '18 December 2026';
export const RATE = 7.5; // standard VAT rate, per cent

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const naira = (n) => `₦${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
export const nm = (n) => (n >= 1e6 ? `₦${(n / 1e6).toFixed(2)}m` : naira(n));
export const pc = (n) => `${n.toFixed(1)}%`;

/* ---------------- Suppliers and invoices ---------------- */
// tin: the TIN in Coastline's own supplier records.
export const SUPPLIERS = {
  LP: { name: 'Lagoon Packaging Ltd', tin: '10442871-0001', what: 'Packaging film' },
  OP: { name: 'Ogun Polymers Ltd', tin: '13390562-0001', what: 'PET preforms' },
  BH: { name: 'Bright Haulage & Logistics', tin: '18825014-0001', what: 'Haulage' },
  IO: { name: 'Ikeja Office Supplies', tin: '20417738-0001', what: 'Office supplies' },
  DC: { name: 'Delta Cartons Nigeria Ltd', tin: '11658230-0001', what: 'Cartons' },
  MF: { name: 'Mainland Facility Services', tin: '19962107-0001', what: 'Cleaning' },
  SP: { name: 'Sunrise Printing Works', tin: '16604495-0001', what: 'Printing' }
};
export const FORMS = { einv: 'E-invoice', pdf: 'PDF by email', photo: 'Photo of a paper invoice' };

// What each invoice says (pre-set; in the product, read from the e-invoice, PDF or photo).
const T = SUPPLIERS, US = CUSTOMER.tin;
export const INVOICES = [
  { id: 'I01', sup: 'LP', no: 'LP-3381', date: '3 Nov', form: 'einv', what: 'Shrink wrap and pallet film', net: 4800000, vat: 360000, total: 5160000, irn: 'LP3381-7Q41-20261103', stamp: true, supTin: T.LP.tin, buyerTin: US },
  { id: 'I02', sup: 'OP', no: 'OP-11207', date: '5 Nov', form: 'einv', what: 'PET preforms, 28 mm', net: 6240000, vat: 468000, total: 6708000, irn: 'OP11207-K2M9-20261105', stamp: true, supTin: T.OP.tin, buyerTin: US },
  { id: 'I03', sup: 'BH', no: 'BH/26/0914', date: '6 Nov', form: 'pdf', what: 'Haulage, Apapa to Ikeja, 18 trips', net: 1350000, vat: 101250, total: 1451250, irn: null, stamp: false, supTin: T.BH.tin, buyerTin: US },
  { id: 'I04', sup: 'IO', no: '00482', date: '7 Nov', form: 'photo', what: 'Printer toner and paper', net: 186000, vat: 13950, total: 199950, irn: null, stamp: false, supTin: T.IO.tin, buyerTin: null },
  { id: 'I05', sup: 'DC', no: 'DC-2026-1187', date: '10 Nov', form: 'einv', what: 'Corrugated cartons', net: 3920000, vat: 313600, total: 4233600, irn: 'DC1187-P7X2-20261110', stamp: true, supTin: T.DC.tin, buyerTin: US },
  { id: 'I06', sup: 'LP', no: 'LP-3402', date: '14 Nov', form: 'einv', what: 'Stretch film', net: 2600000, vat: 195000, total: 2795000, irn: 'LP3402-7R08-20261114', stamp: true, supTin: '10442817-0001', buyerTin: US },
  { id: 'I07', sup: 'MF', no: 'MFS-0611', date: '17 Nov', form: 'pdf', what: 'Warehouse cleaning, November', net: 850000, vat: 63750, total: 913750, irn: null, stamp: false, supTin: T.MF.tin, buyerTin: US },
  { id: 'I08', sup: 'SP', no: 'SP-7720', date: '18 Nov', form: 'einv', what: 'Price labels and shelf strips', net: 920000, vat: 69000, total: 989000, irn: 'SP7720-W3J5-20261118', stamp: false, supTin: T.SP.tin, buyerTin: US },
  { id: 'I09', sup: 'OP', no: 'OP-11207', date: '19 Nov', form: 'einv', what: 'PET preforms, 28 mm', net: 6240000, vat: 468000, total: 6708000, irn: 'OP11207-K2M9-20261105', stamp: true, supTin: T.OP.tin, buyerTin: US },
  { id: 'I10', sup: 'DC', no: 'DC-2026-1204', date: '24 Nov', form: 'einv', what: 'Corrugated cartons', net: 2180000, vat: 163500, total: 2353500, irn: 'DC1204-P8A6-20261124', stamp: true, supTin: T.DC.tin, buyerTin: US },
  { id: 'I11', sup: 'BH', no: 'BH/26/0951', date: '25 Nov', form: 'einv', what: 'Haulage, Apapa to Ikeja, 19 trips', net: 1420000, vat: 106500, total: 1526500, irn: 'BH0951-T5C1-20261125', stamp: true, supTin: T.BH.tin, buyerTin: US },
  { id: 'I12', sup: 'SP', no: 'SP-7741', date: '27 Nov', form: 'einv', what: 'Promotional posters', net: 540000, vat: 40500, total: 580500, irn: 'SP7741-W4L9-20261127', stamp: true, supTin: T.SP.tin, buyerTin: US }
];
export const byId = (id) => INVOICES.find((x) => x.id === id);
export const label = (v) => `${SUPPLIERS[v.sup].name} ${v.no}`;

// Earlier months, already filed (fictional figures).
export const PAST = [
  { month: 'September 2026', n: 11, vat: 1982400, claimed: 1744650 },
  { month: 'October 2026', n: 13, vat: 2214900, claimed: 2051400 }
];

/* ---------------- State ---------------- */
// noirn: how to treat an invoice with no IRN ('fail' = at risk, 'review' = to review).
// decisions: per-finding { reason, adjust }. status: per-invoice { s: 'held' | 'excluded', reason }.
// notes: suppliers sent a readiness note in the demo. log: the activity trail.
const SEED_LOG = INVOICES.map((v) => ({ t: `${v.date} 2026`, ref: v.id, what: `Invoice received from ${SUPPLIERS[v.sup].name}: ${v.no}, ${naira(v.total)} including VAT ${naira(v.vat)}. ${FORMS[v.form]}${v.irn ? ', IRN shown' : ', no IRN'}.` }));
export const freshState = () => ({ noirn: 'fail', decisions: {}, status: {}, notes: {}, log: SEED_LOG.map((x) => ({ ...x })), clock: 0 });

/* ---------------- Checks ---------------- */
export const expectedVat = (v) => Math.round((v.net * RATE) / 100);
export const dupOf = (v) => INVOICES.slice(0, INVOICES.indexOf(v)).find((o) => o.sup === v.sup && (o.no === v.no || (v.irn && o.irn === v.irn)));

// level: 'fail' (VAT at risk until resolved) or 'review' (check before claiming).
export function flags(v, st) {
  const out = [], s = SUPPLIERS[v.sup], dup = dupOf(v);
  if (dup) out.push({ key: 'dup', level: 'fail', title: `Same invoice number${v.irn && v.irn === dup.irn ? ' and IRN' : ''} as ${dup.id} (${dup.date})`,
    basis: 'Duplicate check: each invoice is claimed once',
    text: `This looks like a second copy of ${dup.no}. Claiming the same VAT twice is likely to be found in an audit. Exclude this copy unless the supplier confirms two separate supplies.`,
    ask: `confirmation of whether this is a separate supply from invoice ${dup.no} of ${dup.date}` });
  if (!v.irn) out.push({ key: 'noirn', level: st.noirn, title: 'No IRN: not a validated e-invoice',
    basis: 'E-invoicing: B2B invoices are cleared and given an IRN and a cryptographic stamp',
    text: `This came as a ${FORMS[v.form].toLowerCase()}. Ask ${s.name} to issue it through the e-invoicing system, or ask your tax adviser how to treat it.`,
    ask: 'the invoice issued through the e-invoicing system, with its IRN and stamp' });
  else if (!v.stamp) out.push({ key: 'nostamp', level: 'review', title: 'IRN shown, but no stamp or QR code',
    basis: 'E-invoicing: cleared invoices carry a cryptographic stamp',
    text: 'The invoice shows an IRN but no cryptographic stamp or QR code. Ask for the stamped copy, or confirm the IRN through your access point provider.',
    ask: 'the copy that carries the cryptographic stamp or QR code' });
  if (v.supTin !== s.tin) out.push({ key: 'tin', level: 'fail', title: `Supplier TIN on the invoice (${v.supTin}) doesn't match your records (${s.tin})`,
    basis: `Supplier record: ${s.name}, TIN ${s.tin}`,
    text: 'Two digits look swapped. An invoice under the wrong TIN may not match what the supplier reported. Ask for a corrected invoice.',
    ask: `your correct TIN (${s.tin}) on the invoice` });
  if (v.buyerTin !== CUSTOMER.tin) out.push({ key: 'buyertin', level: 'fail', title: v.buyerTin ? `Your TIN on the invoice is wrong (${v.buyerTin})` : 'Your TIN is missing from the invoice',
    basis: `Buyer check: the invoice should show your TIN, ${CUSTOMER.tin}`,
    text: 'Without your TIN, the invoice does not clearly identify your company as the buyer.',
    ask: `our TIN (${CUSTOMER.tin}) shown as the buyer` });
  const ev = expectedVat(v);
  if (Math.abs(v.vat - ev) > 1) out.push({ key: 'vatcalc', level: 'fail', title: `VAT ${naira(v.vat)} is ${pc((v.vat / v.net) * 100)} of the net amount, not ${RATE}%`,
    basis: `Standard VAT rate: ${RATE}% of ${naira(v.net)} is ${naira(ev)}`,
    text: `Claiming ${naira(v.vat - ev)} more than the correct VAT puts the claim at risk. Ask for a credit note, or claim only ${naira(ev)}.`,
    ask: `VAT at ${RATE}% (${naira(ev)}), or a credit note for the difference` });
  if (Math.abs(v.net + v.vat - v.total) > 1) out.push({ key: 'total', level: 'review', title: `Total ${naira(v.total)} doesn't equal net plus VAT (${naira(v.net + v.vat)})`,
    basis: 'Arithmetic check: net + VAT = total',
    text: 'Probably a typing error, but the supplier may have reported a different figure. Ask for a corrected copy.',
    ask: 'a total that equals net plus VAT' });
  return out.map((f) => ({ ...f, id: `${v.id}-${f.key}` }));
}

export const cleared = (st, fid) => st.decisions[fid] || null;
export const openFlags = (v, st) => flags(v, st).filter((f) => !cleared(st, f.id));
export function status(v, st) {
  const s = st.status[v.id];
  if (s) return s.s;
  const open = openFlags(v, st);
  if (open.some((f) => f.level === 'fail')) return 'risk';
  if (open.length) return 'review';
  return 'safe';
}
// VAT that goes into this month's claim: only for safe invoices, at the corrected amount if that was chosen.
export function claimable(v, st) {
  if (status(v, st) !== 'safe') return 0;
  const d = cleared(st, `${v.id}-vatcalc`);
  return d && d.adjust ? expectedVat(v) : v.vat;
}

export function totals(st) {
  const t = { n: INVOICES.length, vat: 0, safe: 0, risk: 0, review: 0, held: 0, nRisk: 0, nReview: 0, nSafe: 0, nHeld: 0 };
  for (const v of INVOICES) {
    const s = status(v, st);
    t.vat += v.vat;
    if (s === 'safe') { t.safe += claimable(v, st); t.nSafe += 1; }
    if (s === 'risk') { t.risk += v.vat; t.nRisk += 1; }
    if (s === 'review') { t.review += v.vat; t.nReview += 1; }
    if (s === 'held' || s === 'excluded') { t.held += v.vat; t.nHeld += 1; }
  }
  return t;
}

/* ---------------- Suppliers ---------------- */
export function supplierRows(st) {
  return Object.entries(SUPPLIERS).map(([k, s]) => {
    const inv = INVOICES.filter((v) => v.sup === k), withIrn = inv.filter((v) => v.irn).length;
    const ready = withIrn === inv.length ? 'ready' : withIrn ? 'mixed' : 'notready';
    const notSafe = inv.filter((v) => status(v, st) !== 'safe').reduce((a, v) => a + v.vat, 0);
    return { k, s, inv, withIrn, ready, vat: inv.reduce((a, v) => a + v.vat, 0), notSafe, safe: inv.reduce((a, v) => a + claimable(v, st), 0) };
  });
}

/* ---------------- Chips ---------------- */
export const STATUS = {
  safe: ['s-ok', 'Safe to claim'],
  review: ['s-watch', 'To review'],
  risk: ['s-under', 'At risk'],
  held: ['s-gap', 'Held for correction'],
  excluded: ['s-gap', 'Excluded'],
  fail: ['s-under', 'At risk'],
  freview: ['s-watch', 'Review'],
  cleared: ['s-ok', 'Cleared'],
  pass: ['s-ok', 'Pass'],
  ready: ['s-ok', 'Sends e-invoices'],
  mixed: ['s-watch', 'Switching'],
  notready: ['s-under', 'Not ready'],
  filed: ['s-gap', 'Filed']
};
export const statusChip = (k) => `<span class="verdict ${STATUS[k][0]}">${STATUS[k][1]}</span>`;

/* ---------------- Visual helpers (HTML strings) ---------------- */
const row = (name, val, note, ok) => `<tr class="${ok === false ? 'flag' : ''}"><th scope="row">${name}${note ? `<span class="reg">${note}</span>` : ''}</th><td${ok === false ? ' class="neg"' : ''}>${val}</td></tr>`;
export function invoiceTable(v) {
  const s = SUPPLIERS[v.sup], ev = expectedVat(v), dup = dupOf(v);
  return `<table class="ledger cost"><caption class="sr-only">Sample invoice ${esc(v.no)} from ${esc(s.name)}, as read, with Vartmark's checks</caption><thead><tr><th scope="col">Invoice ${esc(v.no)}</th><th scope="col">As read</th></tr></thead><tbody>
    ${row('Received as', FORMS[v.form], '', v.form === 'einv' ? undefined : false)}
    ${row('IRN', v.irn ? esc(v.irn) : 'None', dup && v.irn === dup.irn ? `Also on ${dup.id}` : '', v.irn ? !(dup && v.irn === dup.irn) : false)}
    ${row('Stamp or QR code', v.stamp ? 'Present' : 'None', '', v.stamp)}
    ${row('Supplier TIN', esc(v.supTin), `Your records: ${s.tin}`, v.supTin === s.tin)}
    ${row('Buyer TIN', v.buyerTin ? esc(v.buyerTin) : 'Missing', `Yours: ${CUSTOMER.tin}`, v.buyerTin === CUSTOMER.tin)}
    ${row('Net amount', naira(v.net), esc(v.what))}
    ${row('VAT', naira(v.vat), `${RATE}% would be ${naira(ev)}`, Math.abs(v.vat - ev) <= 1)}
    ${row('Total', naira(v.total), `Net + VAT = ${naira(v.net + v.vat)}`, Math.abs(v.net + v.vat - v.total) <= 1)}
  </tbody></table>`;
}

export function flagList(v, st) {
  const fs = flags(v, st);
  if (!fs.length) return `<ul class="alerts"><li class="closed"><span><b class="t">All checks pass</b><span class="meta">IRN, stamp, both TINs, VAT rate and totals all match.</span></span>${statusChip('pass')}</li></ul>`;
  return `<ul class="alerts">${fs.map((f) => { const c = cleared(st, f.id); return `<li class="${c ? 'closed' : f.level === 'fail' ? 'high' : 'medium'}"><span><b class="t">${esc(f.title)}</b><span class="meta">${esc(f.basis)}</span></span>${statusChip(c ? 'cleared' : f.level === 'fail' ? 'fail' : 'freview')}<span class="txt">${esc(f.text)}</span></li>`; }).join('')}</ul>`;
}

export function draftRequest(v, st) {
  const s = SUPPLIERS[v.sup], asks = openFlags(v, st).map((f) => `- ${f.ask}`);
  return `Subject: Corrected invoice needed: ${v.no}

Dear ${s.name} accounts team,

We received your invoice ${v.no} dated ${v.date} 2026 for ${naira(v.total)}, including VAT of ${naira(v.vat)}. Before we can claim the VAT on it, we need:
${asks.length ? asks.join('\n') : '- a corrected copy of the invoice'}

Please send the corrected invoice to our accounts payable team.

Thank you,
Accounts payable, ${CUSTOMER.name}`;
}

export function draftNote(k) {
  const s = SUPPLIERS[k];
  return `Subject: Please send e-invoices from now on

Dear ${s.name} accounts team,

Some of your recent invoices to ${CUSTOMER.name} reached us as PDFs or paper, without an IRN. From now on, please issue every invoice to us through the e-invoicing system, so that it carries an IRN and a cryptographic stamp, and show our TIN, ${CUSTOMER.tin}.

Thank you,
Accounts payable, ${CUSTOMER.name}`;
}

export function scheduleRows(st) {
  return INVOICES.filter((v) => status(v, st) === 'safe').map((v) => ({ v, s: SUPPLIERS[v.sup], claim: claimable(v, st) }));
}
export function scheduleCsv(st) {
  const q = (x) => `"${String(x).replace(/"/g, '""')}"`;
  const lines = [['Supplier', 'Supplier TIN', 'Invoice', 'Date', 'IRN', 'Net (NGN)', 'VAT on invoice (NGN)', 'VAT claimed (NGN)'].map(q).join(',')];
  for (const { v, s, claim } of scheduleRows(st)) lines.push([s.name, v.supTin, v.no, `${v.date} 2026`, v.irn || '', v.net, v.vat, claim].map(q).join(','));
  return lines.join('\r\n') + '\r\n';
}
