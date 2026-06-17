const { ACTORS, runActor } = require('../lib/apify');
const { KYB_STATE_CHOICES } = require('../lib/constants');

const perform = async (z, bundle) =>
  runActor(z, bundle, ACTORS.businessSearch, {
    companyName: bundle.inputData.companyName,
    states: bundle.inputData.states,
    exactMatch: bundle.inputData.exactMatch,
    maxResultsPerState: bundle.inputData.maxResultsPerState,
  });

module.exports = {
  key: 'business_search',
  noun: 'Business Registration',
  display: {
    label: 'Business Search (KYB)',
    description:
      "Find a company's official Secretary of State business registration across 25 U.S. states.",
  },
  operation: {
    inputFields: [
      {
        key: 'companyName',
        label: 'Company Name',
        type: 'string',
        required: true,
        helpText: 'Business name (or part of it) to search for, e.g. **Stripe**.',
      },
      {
        key: 'states',
        label: 'States',
        type: 'string',
        list: true,
        choices: KYB_STATE_CHOICES,
        helpText:
          "State registries to query. Leave empty for all 25. Tip: query 1-2 states to stay within Zapier's ~30s step limit.",
      },
      {
        key: 'exactMatch',
        label: 'Exact Match Only',
        type: 'boolean',
        helpText: 'Return only entities whose name exactly equals the query (case-insensitive).',
      },
      {
        key: 'maxResultsPerState',
        label: 'Max Results Per State',
        type: 'integer',
        default: '25',
        helpText: 'Cap on records per state (1-200).',
      },
    ],
    perform,
    sample: {
      state: 'NY',
      name: 'STRIPE, INC.',
      status: 'Active',
      entityType: 'Foreign Business Corporation',
      registrationDate: '2011-09-26',
      registeredAgent: 'C T CORPORATION SYSTEM',
      sourceUrl: 'https://apps.dos.ny.gov/publicInquiry/',
    },
  },
};
