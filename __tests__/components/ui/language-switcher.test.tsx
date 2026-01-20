import { render, screen, fireEvent } from '@testing-library/react';
import { LanguageSwitcher } from '@/components/ui/language-switcher';
import { useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';

jest.mock('next-intl', () => ({
  useLocale: jest.fn(),
}));

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  usePathname: jest.fn(),
}));

describe('LanguageSwitcher', () => {
  const mockPush = jest.fn();
  const mockUseRouter = useRouter as jest.MockedFunction<typeof useRouter>;
  const mockUsePathname = usePathname as jest.MockedFunction<typeof usePathname>;
  const mockUseLocale = useLocale as jest.MockedFunction<typeof useLocale>;

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseRouter.mockReturnValue({ push: mockPush } as any);
    mockUsePathname.mockReturnValue('/en/dashboard');
    mockUseLocale.mockReturnValue('en');
  });

  it('renders language switcher button', () => {
    render(<LanguageSwitcher />);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
  });

  it('shows current language in dropdown', () => {
    render(<LanguageSwitcher />);
    const button = screen.getByRole('button');
    fireEvent.click(button);
    
    expect(screen.getByText('English')).toBeInTheDocument();
    expect(screen.getByText('Nederlands')).toBeInTheDocument();
    expect(screen.getByText('Français')).toBeInTheDocument();
  });

  it('changes language when option is clicked', () => {
    render(<LanguageSwitcher />);
    const button = screen.getByRole('button');
    fireEvent.click(button);
    
    const nlOption = screen.getByText('Nederlands');
    fireEvent.click(nlOption);
    
    expect(mockPush).toHaveBeenCalledWith('/nl/dashboard');
  });
});
