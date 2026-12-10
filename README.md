# myWeather
A simple weather forecast web application.

## Local development

Requires Node.js 24 or newer.

1. Run `npm ci` in the repository root and `npm ci --prefix client`.
2. Copy `.env.example` to `.env` and set your Weatherstack API key (HTTPS access required).
3. Run `npm start` in the root and `npm start --prefix client` in another terminal.
4. Open the Vite URL printed in the terminal.

Tests: `npm test` and `npm test --prefix client`.
Production frontend build: `npm run build --prefix client` (output: `client/dist`).
Configure your production host to route /api requests to the Express server.
