// Published facts used on the site. Each was checked on 19 Dec 2026 against the linked page.
// They describe Nigeria's e-invoicing rollout, not Vartmark's results.

export const URLS = {
  kpmg: 'https://kpmg.com/us/en/taxnewsflash/news/2026/02/nigeria-phased-rollout-e-invoicing-electronic-fiscal-system',
  ey: 'https://www.ey.com/en_gl/technical/tax-alerts/nigerias-federal-inland-revenue-service-rolls-out-e-invoicing-platform',
  acca: 'https://abmagazine.accaglobal.com/global/articles/2026/feb/business/nigerian-companies-tackle-e-invoicing.html'
};

export const STATS = [
  { figure: '1 Jul 2026', text: 'go-live for medium taxpayers (₦1bn to ₦5bn turnover) on the national e-invoicing system, with compliance enforcement scheduled for January to March 2027.', source: 'KPMG on the NRS timeline, Feb 2026', url: URLS.kpmg },
  { figure: '1 Jul 2027', text: 'go-live for taxpayers under ₦1bn turnover, with enforcement scheduled for January to March 2028. Many of a medium company\'s suppliers are in this group.', source: 'KPMG on the NRS timeline, Feb 2026', url: URLS.kpmg },
  { figure: 'IRN + stamp', text: 'Business-to-business and business-to-government invoices are cleared before they reach the buyer, and cleared invoices receive an Invoice Reference Number and a cryptographic stamp.', source: 'EY tax alert, May 2025', url: URLS.ey }
];

export const SIGNALS = [
  { title: 'Enforcement is weeks away', text: 'The NRS timeline puts compliance enforcement for medium taxpayers in January to March 2027, after a review period in October and November 2026.', source: 'KPMG, Feb 2026', url: URLS.kpmg },
  { title: 'Input VAT is on the line', text: 'Writing about the tax reforms then before parliament, EY noted in May 2025 that non-compliant invoices risk the loss of input-VAT credit.', source: 'EY tax alert, May 2025', url: URLS.ey },
  { title: 'Finance teams are stretched', text: 'ACCA reported in February 2026 that finance professionals in smaller companies are expected to close the e-invoicing skills gap themselves.', source: 'ACCA Accountancy Business, Feb 2026', url: URLS.acca },
  { title: 'Suppliers arrive in waves', text: 'Large taxpayers started in November 2025, medium ones in July 2026 and smaller ones only in July 2027, so a buyer\'s suppliers will be at different stages for more than a year.', source: 'KPMG, Feb 2026', url: URLS.kpmg }
];

export const LIMIT_NOTE = 'Vartmark checks the invoices you receive and keeps the record. It is not a tax adviser or an accredited access point provider, it does not issue invoices or file returns, and it does not confirm invoices with the NRS. What you claim stays your decision and your adviser\'s.';

export const SOURCE_NOTE = 'These sources describe Nigeria\'s e-invoicing rollout as published between May 2025 and February 2026. The schedule has shifted since it was first announced and may shift again. None of this is a result achieved by Vartmark, which has no customers yet.';
