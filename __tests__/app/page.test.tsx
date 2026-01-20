import { render, screen } from '@testing-library/react';
import Home from '@/app/page';

describe('Home Page', () => {
  it('renders welcome message', () => {
    render(<Home />);
    const heading = screen.getByRole('heading', { name: /welcome to westwp/i });
    expect(heading).toBeInTheDocument();
  });

  it('renders description text', () => {
    render(<Home />);
    const description = screen.getByText(/ai-powered wordpress management platform/i);
    expect(description).toBeInTheDocument();
  });

  it('has proper layout structure', () => {
    const { container } = render(<Home />);
    const main = container.querySelector('main');
    expect(main).toBeInTheDocument();
    expect(main).toHaveClass('flex', 'min-h-screen');
  });
});
