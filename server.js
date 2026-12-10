const express = require('express');

function createApp({ fetchWeather = fetch, key = process.env.WEATHERSTACK_API_KEY } = {}) {
  const app = express();

  app.get('/', (req, res) => {
    res.send('The local server is working just fine.');
  });

  app.get('/api/weather/', (req, res) => {
    res.json({ error: 'Location required.' });
  });

  app.get('/api/weather/:location', async (req, res) => {
    if (!key) return res.status(503).json({ error: 'Weather API key is not configured.' });
    const url = new URL('https://api.weatherstack.com/current');
    url.searchParams.set('access_key', key);
    url.searchParams.set('query', req.params.location);
    try {
      const response = await fetchWeather(url, { signal: AbortSignal.timeout(10000) });
      if (!response.ok) throw new Error('Upstream error');
      const data = await response.json();
      if (!data.current || !data.location) {
        return res.status(502).json({ error: 'Weather data unavailable.' });
      }
      return res.json(data);
    } catch {
      return res.status(502).json({ error: 'Weather service unavailable.' });
    }
  });

  return app;
}

if (require.main === module) {
  const port = process.env.PORT || 5000;
  createApp().listen(port, () => console.log(`Server started on port ${port}.`));
}

module.exports = { createApp };
