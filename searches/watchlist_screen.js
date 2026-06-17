const { ACTORS, runActor } = require('../lib/apify');

const perform = async (z, bundle) =>
  runActor(z, bundle, ACTORS.watchlist, {
    name: bundle.inputData.name,
    minScore: bundle.inputData.minScore,
    includeAliases: bundle.inputData.includeAliases,
    maxResults: bundle.inputData.maxResults,
    lists: bundle.inputData.lists,
  });

module.exports = {
  key: 'watchlist_screen',
  noun: 'Watchlist Match',
  display: {
    label: 'Watchlist Screen',
    description:
      'Screen a person or business name against 12 U.S. government watchlists (OFAC, BIS, State Dept) via the Consolidated Screening List.',
  },
  operation: {
    inputFields: [
      {
        key: 'name',
        label: 'Name to Screen',
        type: 'string',
        required: true,
        helpText:
          'Person or business name, e.g. **Huawei Technologies**. Name-based screening, NOT identity confirmation — verify any hit against the official source before acting.',
      },
      {
        key: 'minScore',
        label: 'Minimum Match Score',
        type: 'integer',
        default: '85',
        helpText: 'Fuzzy-match threshold (0-100). 85 balances recall vs. false positives.',
      },
      {
        key: 'includeAliases',
        label: 'Include Aliases (AKA)',
        type: 'boolean',
        helpText: 'Also match alternate names / AKAs. Default on.',
      },
      {
        key: 'maxResults',
        label: 'Max Results',
        type: 'integer',
        default: '100',
        helpText: 'Cap on matches returned (1-500).',
      },
      {
        key: 'lists',
        label: 'Filter to Lists',
        type: 'string',
        list: true,
        helpText: 'Optional source-list name substrings, e.g. SDN, Entity List. Leave empty for all lists.',
      },
    ],
    perform,
    sample: {
      name: 'HUAWEI TECHNOLOGIES CO., LTD.',
      score: 97,
      source: 'Entity List (BIS)',
      programs: ['EAR'],
      country: 'CN',
      address: 'Shenzhen, China',
      sourceListUrl: 'https://www.trade.gov/consolidated-screening-list',
    },
  },
};
