import { render, screen } from '@testing-library/react';
import App from './App';

test('shows the About page at /about', () => {
  window.history.pushState({}, '', '/about');
  render(<App />);
  expect(screen.getByRole('navigation')).toBeInTheDocument();
  expect(document.body).toHaveTextContent(/about/i);
});
