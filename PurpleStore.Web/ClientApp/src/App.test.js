import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

it('renders without crashing', async () => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      json: async () => ({
        benefits: [],
        products: [],
        totalStock: 0
      })
    })
  );

  const div = document.createElement('div');
  const root = createRoot(div);

  root.render(<App />);

  await new Promise((resolve) => {
    setTimeout(resolve, 50);
  });
});
