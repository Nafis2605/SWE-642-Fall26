/*
 * Author: Fahim Arsad Nafis
 * SWE 642 - Assignment 4
 *
 * Tests for the page routing: the home page and what happens with an unknown address.
 */

import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App.jsx';

// MemoryRouter lets a test start the app at any address without a real browser
function renderAt(address) {
  render(
    <MemoryRouter initialEntries={[address]}>
      <App />
    </MemoryRouter>
  );
}

describe('App routing', () => {
  it('shows the home page with links to the survey and the list', () => {
    renderAt('/');
    expect(screen.getByRole('heading', { name: 'Campus Visit Survey' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Take the survey' })).toHaveAttribute('href', '/survey');
    expect(screen.getByRole('link', { name: 'View all surveys' })).toHaveAttribute('href', '/surveys');
  });

  it('sends an unknown address back to the home page', () => {
    renderAt('/nope');
    expect(screen.getByRole('heading', { name: 'Campus Visit Survey' })).toBeInTheDocument();
  });
});
