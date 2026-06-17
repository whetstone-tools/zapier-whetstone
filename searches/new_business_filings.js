const { ACTORS, runActor } = require('../lib/apify');
const { FILING_STATE_CHOICES } = require('../lib/constants');

const perform = async (z, bundle) =>
  runActor(z, bundle, ACTORS.filings, {
    states: bundle.inputData.states,
    daysBack: bundle.inputData.daysBack,
    sinceDate: bundle.inputData.sinceDate,
    maxResultsPerState: bundle.inputData.maxResultsPerState,
  });

module.exports = {
  key: 'new_business_filings',
  noun: 'Business Filing',
  display: {
    label: 'New Business Filings',
    description:
      'Pull newly registered U.S. businesses from official state sources (10 states), windowed by date. Useful for sales-lead feeds.',
  },
  operation: {
    inputFields: [
      {
        key: 'states',
        label: 'States',
        type: 'string',
        list: true,
        choices: FILING_STATE_CHOICES,
        helpText:
          "State sources to pull from. Leave empty for all 10. Tip: query 1-2 states to stay within Zapier's ~30s step limit.",
      },
      {
        key: 'daysBack',
        label: 'Look-Back Window (Days)',
        type: 'integer',
        default: '7',
        helpText: 'Registrations from the last N days (1-90). PA lags ~1 week; use 10+ for PA.',
      },
      {
        key: 'sinceDate',
        label: 'Since Date (overrides look-back)',
        type: 'string',
        helpText: 'Optional fixed start date in YYYY-MM-DD format.',
      },
      {
        key: 'maxResultsPerState',
        label: 'Max Results Per State',
        type: 'integer',
        default: '100',
        helpText: 'Cap on registrations per state (1-2000).',
      },
    ],
    perform,
    sample: {
      state: 'TX',
      name: 'ACME HOLDINGS LLC',
      filingDate: '2026-06-12',
      entityType: 'Domestic Limited Liability Company',
      status: 'Active',
      sourceUrl: 'https://mycpa.cpa.state.tx.us/coa/',
    },
  },
};
