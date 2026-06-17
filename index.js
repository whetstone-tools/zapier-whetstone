const authentication = require('./authentication');
const { addBearerHeader } = require('./lib/apify');

const businessSearch = require('./searches/business_search');
const newBusinessFilings = require('./searches/new_business_filings');
const watchlistScreen = require('./searches/watchlist_screen');
const federalAwards = require('./searches/federal_awards');

// Whetstone Public Records — a Zapier integration that wraps the four Whetstone
// actors on Apify. Modeled as searches (read-only lookups against public data).
module.exports = {
  version: require('./package.json').version,
  platformVersion: require('zapier-platform-core').version,

  authentication,

  beforeRequest: [addBearerHeader],
  afterResponse: [],

  triggers: {},

  searches: {
    [businessSearch.key]: businessSearch,
    [newBusinessFilings.key]: newBusinessFilings,
    [watchlistScreen.key]: watchlistScreen,
    [federalAwards.key]: federalAwards,
  },

  creates: {},

  resources: {},
};
