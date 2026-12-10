import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test, vi } from 'vitest';
import App from './App';

afterEach(() => vi.unstubAllGlobals());

test('renders weather and searches for another city', async () => {
  const fetchMock = vi.fn(async (url) => ({
    json: async () => ({
      location: { name: url.includes('London') ? 'London' : 'Amsterdam', country: 'Netherlands' },
      current: { temperature: 12, weather_descriptions: ['Clear'], feelslike: 10, pressure: 1010, precip: 0, humidity: 70, uv_index: 1 },
    }),
  }));
  vi.stubGlobal('fetch', fetchMock);
  render(<App />);
  expect(await screen.findByText('Amsterdam')).toBeInTheDocument();
  await userEvent.type(screen.getByPlaceholderText('take me somewhere'), 'London');
  await userEvent.click(screen.getByRole('button', { name: 'GO' }));
  expect(await screen.findByText('London')).toBeInTheDocument();
  expect(fetchMock).toHaveBeenLastCalledWith('/api/weather/London');
});

test('shows an error instead of crashing for unavailable weather', async () => {
  vi.stubGlobal('fetch', vi.fn(async () => ({ json: async () => ({ error: 'Unavailable' }) })));
  render(<App />);
  expect(await screen.findByText('Weather information unavailable. Please try again later.')).toBeInTheDocument();
});

test('shows failed searches alongside previous results and allows retry', async () => {
  const weather = name => ({
    location: { name, country: 'Netherlands' },
    current: { temperature: 12, weather_descriptions: ['Clear'], feelslike: 10, pressure: 1010, precip: 0, humidity: 70, uv_index: 1 },
  });
  const fetchMock = vi.fn()
    .mockResolvedValueOnce({ json: async () => weather('Amsterdam') })
    .mockResolvedValueOnce({ json: async () => ({ error: 'Unavailable' }) })
    .mockResolvedValueOnce({ json: async () => weather('Rotterdam') });
  vi.stubGlobal('fetch', fetchMock);
  render(<App />);
  expect(await screen.findByText('Amsterdam')).toBeInTheDocument();
  await userEvent.type(screen.getByPlaceholderText('take me somewhere'), 'Rotterdam');
  await userEvent.click(screen.getByRole('button', { name: 'GO' }));
  expect(await screen.findByRole('alert')).toHaveTextContent('Showing previous weather results.');
  expect(screen.getByText('Amsterdam')).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'GO' }));
  expect(await screen.findByText('Rotterdam')).toBeInTheDocument();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});
