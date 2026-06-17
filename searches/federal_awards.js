const { ACTORS, runActor } = require('../lib/apify');
const { AWARD_TYPE_CHOICES } = require('../lib/constants');

const perform = async (z, bundle) =>
  runActor(z, bundle, ACTORS.awards, {
    recipientName: bundle.inputData.recipientName,
    awardTypes: bundle.inputData.awardTypes,
    sinceFiscalYear: bundle.inputData.sinceFiscalYear,
    maxResults: bundle.inputData.maxResults,
  });

module.exports = {
  key: 'federal_awards',
  noun: 'Federal Award',
  display: {
    label: 'Federal Awards',
    description:
      "Look up a U.S. company's federal contracts, grants, and loans (USAspending.gov) with amounts, agencies, and dates.",
  },
  operation: {
    inputFields: [
      {
        key: 'recipientName',
        label: 'Recipient Name',
        type: 'string',
        required: true,
        helpText: 'Company or organization name, e.g. **Booz Allen Hamilton**.',
      },
      {
        key: 'awardTypes',
        label: 'Award Types',
        type: 'string',
        list: true,
        choices: AWARD_TYPE_CHOICES,
        helpText: 'Categories of awards to return. Leave empty for all.',
      },
      {
        key: 'sinceFiscalYear',
        label: 'Since Fiscal Year',
        type: 'integer',
        helpText: 'Earliest federal fiscal year (>= 2008). Leave empty for the default (last 5 years).',
      },
      {
        key: 'maxResults',
        label: 'Max Results',
        type: 'integer',
        default: '50',
        helpText: 'Maximum total award records (1-500).',
      },
    ],
    perform,
    sample: {
      recipientName: 'BOOZ ALLEN HAMILTON INC.',
      awardType: 'contracts',
      amount: 1380000000,
      awardingAgency: 'General Services Administration',
      awardId: '47QTCA21D006K',
      actionDate: '2022-09-30',
      description: 'IT PROFESSIONAL SERVICES',
      sourceUrl: 'https://www.usaspending.gov/',
    },
  },
};
