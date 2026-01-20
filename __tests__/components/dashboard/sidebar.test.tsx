import { render, screen } from '@testing-library/react';
import { Sidebar } from '@/components/dashboard/sidebar';
import { usePathname } from 'next/navigation';

jest.mock('next/navigation', () => ({
  usePathname: jest.fn(),
  Link: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

describe('Sidebar', () => {
  it('renders navigation items', () => {
    (usePathname as jest.Mock).mockReturnValue('/dashboard');
    render(<Sidebar />);

    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Sites')).toBeInTheDocument();
    expect(screen.getByText('Content')).toBeInTheDocument();
    expect(screen.getByText('Insights')).toBeInTheDocument();
    expect(screen.getByText('Reports')).toBeInTheDocument();
    expect(screen.getByText('Settings')).toBeInTheDocument();
  });

  it('highlights active route', () => {
    (usePathname as jest.Mock).mockReturnValue('/dashboard/sites');
    render(<Sidebar />);

    const sitesLink = screen.getByText('Sites').closest('a');
    expect(sitesLink).toHaveClass('bg-primary');
  });

  it('renders WestWP branding', () => {
    (usePathname as jest.Mock).mockReturnValue('/dashboard');
    render(<Sidebar />);

    expect(screen.getByText('WestWP')).toBeInTheDocument();
  });
});
