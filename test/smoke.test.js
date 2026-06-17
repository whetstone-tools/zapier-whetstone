// Offline structural tests (no network, no token). Run: npm test
const test = require('node:test');
const assert = require('node:assert');
const App = require('../index');

test('exposes the four search actions', () => {
  assert.deepStrictEqual(
    Object.keys(App.searches).sort(),
    ['business_search', 'federal_awards', 'new_business_filings', 'watchlist_screen']
  );
});

test('uses custom apiToken auth with a token test', () => {
  assert.strictEqual(App.authentication.type, 'custom');
  assert.ok(App.authentication.fields.some((f) => f.key === 'apiToken'));
  assert.strictEqual(typeof App.authentication.test, 'function');
});

test('registers the bearer-header middleware', () => {
  assert.ok(Array.isArray(App.beforeRequest) && App.beforeRequest.length >= 1);
});

test('each search has perform, inputFields, and a sample', () => {
  for (const key of Object.keys(App.searches)) {
    const op = App.searches[key].operation;
    assert.strictEqual(typeof op.perform, 'function', `${key}: perform`);
    assert.ok(Array.isArray(op.inputFields) && op.inputFields.length >= 1, `${key}: inputFields`);
    assert.ok(op.sample && typeof op.sample === 'object', `${key}: sample`);
  }
});

test('beforeRequest middleware attaches the bearer token', () => {
  const { addBearerHeader } = require('../lib/apify');
  const req = addBearerHeader({ headers: {} }, null, { authData: { apiToken: 'apify_api_TEST' } });
  assert.strictEqual(req.headers.Authorization, 'Bearer apify_api_TEST');
});
