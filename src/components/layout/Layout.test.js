import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Layout from './Layout';

test('renders its children inside the page layout', () => {
  render(<Layout>Hello</Layout>, { wrapper: MemoryRouter });
  expect(screen.getByText('Hello')).toBeInTheDocument();
});
