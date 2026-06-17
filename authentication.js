// Custom (API-key) authentication: the user pastes their own Apify API token.
// Every actor run bills to THEIR Apify account under pay-per-result pricing, so
// the user controls their own spend and Whetstone earns the per-result fee.
module.exports = {
  type: 'custom',
  fields: [
    {
      key: 'apiToken',
      label: 'Apify API Token',
      type: 'password',
      required: true,
      helpText:
        'Your Apify API token. Get it at apify.com → Settings → API & Integrations. ' +
        'Runs you trigger bill to your own Apify account (pay-per-result).',
    },
  ],
  // Verify the token by fetching the Apify user profile. The Bearer header is
  // added by the beforeRequest middleware in index.js.
  test: async (z) => {
    const response = await z.request({ url: 'https://api.apify.com/v2/users/me' });
    // Apify wraps payloads in a "data" envelope; unwrap for connectionLabel.
    return (response.data && response.data.data) || response.data;
  },
  connectionLabel: '{{username}}',
};
