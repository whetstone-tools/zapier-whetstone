// Choice maps shared by the search input fields. Values are sent to the actor;
// labels are shown in the Zapier editor. These MUST mirror each actor's
// input_schema enum (kept in sync with the n8n node and MCP server).

// 25 states supported by the Business Search (KYB) actor.
const KYB_STATE_CHOICES = {
  NY: 'New York',
  CO: 'Colorado',
  OR: 'Oregon',
  CT: 'Connecticut',
  PA: 'Pennsylvania',
  TX: 'Texas',
  FL: 'Florida',
  HI: 'Hawaii',
  VA: 'Virginia',
  NM: 'New Mexico',
  MS: 'Mississippi',
  DC: 'District of Columbia',
  ID: 'Idaho',
  NJ: 'New Jersey',
  IA: 'Iowa',
  AL: 'Alabama',
  WI: 'Wisconsin',
  WV: 'West Virginia',
  KY: 'Kentucky',
  RI: 'Rhode Island',
  ND: 'North Dakota',
  AR: 'Arkansas',
  MO: 'Missouri',
  MT: 'Montana',
  VT: 'Vermont',
};

// 10 states supported by the New Business Filings actor.
const FILING_STATE_CHOICES = {
  NY: 'New York',
  CO: 'Colorado',
  OR: 'Oregon',
  CT: 'Connecticut',
  PA: 'Pennsylvania',
  TX: 'Texas',
  DC: 'District of Columbia',
  MS: 'Mississippi',
  WV: 'West Virginia',
  FL: 'Florida',
};

// Federal award categories (USAspending).
const AWARD_TYPE_CHOICES = {
  contracts: 'Contracts',
  grants: 'Grants',
  loans: 'Loans',
  direct_payments: 'Direct Payments',
  idvs: 'IDVs (Indefinite Delivery Vehicles)',
  other_financial_assistance: 'Other Financial Assistance',
};

module.exports = { KYB_STATE_CHOICES, FILING_STATE_CHOICES, AWARD_TYPE_CHOICES };
