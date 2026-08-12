jest.mock('framer-motion', () => {
  const React = require('react');
  const handler = {
    get: (_target: object, prop: string) =>
      ({ children, ...props }: { children?: React.ReactNode; [key: string]: unknown }) =>
        React.createElement(prop, props, children),
  };
  return {
    motion: new Proxy({}, handler),
    AnimatePresence: ({ children }: { children: React.ReactNode }) =>
      React.createElement(React.Fragment, null, children),
    useScroll: () => ({ scrollYProgress: { get: () => 0 } }),
    useTransform: () => 0,
  };
});

import React from 'react';

import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche le titre PulseSocial', () => {
  render(<App />);
  const titleElements = screen.getAllByText(/Pulse/i);
  expect(titleElements.length).toBeGreaterThan(0);
});
