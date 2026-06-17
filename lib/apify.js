// Shared Apify plumbing for every Whetstone search action.

// Apify actor IDs (username~actor-name) behind each search.
const ACTORS = {
  businessSearch: 'whetstonetools~secretary-of-state-business-search',
  filings: 'whetstonetools~new-business-filings-monitor',
  watchlist: 'whetstonetools~ofac-sanctions-screen',
  awards: 'whetstonetools~federal-awards-lookup',
};

// beforeRequest middleware: attach the user's Apify token to every API call.
const addBearerHeader = (request, z, bundle) => {
  if (bundle.authData && bundle.authData.apiToken) {
    request.headers = request.headers || {};
    request.headers.Authorization = `Bearer ${bundle.authData.apiToken}`;
  }
  return request;
};

// Drop undefined/null/empty values so the actor falls back to its own defaults.
const clean = (obj) => {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null) continue;
    if (Array.isArray(v) && v.length === 0) continue;
    if (typeof v === 'string' && v.trim() === '') continue;
    out[k] = v;
  }
  return out;
};

// Run a Whetstone actor synchronously and return its dataset items as an array.
//
// Note: Apify's timeout is 300s, but a Zapier action step must finish within
// ~30s. Single-state / modest-result queries return well inside that; broad
// all-state queries can exceed it. Field help text steers users to scope tight.
const runActor = async (z, bundle, actorId, input) => {
  const response = await z.request({
    url: `https://api.apify.com/v2/acts/${actorId}/run-sync-get-dataset-items`,
    method: 'POST',
    params: { timeout: 300, format: 'json', clean: 'true' },
    headers: { 'Content-Type': 'application/json' },
    body: clean(input),
  });
  const data = response.data;
  if (Array.isArray(data)) return data;
  return data ? [data] : [];
};

module.exports = { ACTORS, addBearerHeader, clean, runActor };
