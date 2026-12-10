const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('./server');

async function withServer(options, run) {
  const server = createApp(options).listen(0);
  try { await run('http://127.0.0.1:' + server.address().port); }
  finally { await new Promise(resolve => server.close(resolve)); }
}

test('weather endpoint correctly encodes location and returns data', async () => {
  const payload = { location: { name: 'New York' }, current: { temperature: 14 } };
  await withServer({ key: 'test-key', fetchWeather: async url => {
    assert.equal(url.protocol, 'https:');
    assert.equal(url.searchParams.get('query'), 'New York');
    return { ok: true, json: async () => payload };
  } }, async base => {
    assert.deepEqual(await (await fetch(base + '/api/weather/New%20York')).json(), payload);
    assert.deepEqual(await (await fetch(base + '/api/weather/')).json(), { error: 'Location required.' });
  });
});

test('missing configuration and upstream failure return controlled errors', async () => {
  await withServer({ key: '' }, async base => {
    assert.equal((await fetch(base + '/api/weather/Amsterdam')).status, 503);
  });
  await withServer({ key: 'test', fetchWeather: async () => { throw Error('offline'); } }, async base => {
    assert.equal((await fetch(base + '/api/weather/Amsterdam')).status, 502);
  });
});
