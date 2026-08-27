/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

jest.mock('../src/services/productApi', () => ({
  fetchProducts: jest.fn().mockResolvedValue([]),
}));

test('renders correctly', () => {
  let renderer: ReturnType<typeof ReactTestRenderer.create>;

  ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(<App />);
    renderer.unmount();
  });
});
