import { render, screen, fireEvent } from '@testing-library/react';
import { OnboardingWizard } from '@/components/onboarding/onboarding-wizard';
import { useRouter } from 'next/navigation';

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn() }),
}));

describe('OnboardingWizard', () => {
  it('renders welcome step by default', () => {
    render(<OnboardingWizard />);
    expect(screen.getByText('Welcome to WestWP!')).toBeInTheDocument();
  });

  it('shows progress indicator', () => {
    render(<OnboardingWizard />);
    expect(screen.getByText('Welcome')).toBeInTheDocument();
    expect(screen.getByText('Connect Site')).toBeInTheDocument();
    expect(screen.getByText('Setup Integrations')).toBeInTheDocument();
    expect(screen.getByText('Dashboard Tour')).toBeInTheDocument();
  });

  it('navigates to next step', () => {
    render(<OnboardingWizard />);
    const nextButton = screen.getByText('Get Started');
    fireEvent.click(nextButton);
    
    // Should show site connection step
    expect(screen.getByText('Connect Your First Site')).toBeInTheDocument();
  });

  it('navigates back to previous step', () => {
    render(<OnboardingWizard initialStep="site" />);
    const backButton = screen.getByText('Back');
    fireEvent.click(backButton);
    
    // Should show welcome step
    expect(screen.getByText('Welcome to WestWP!')).toBeInTheDocument();
  });

  it('disables back button on first step', () => {
    render(<OnboardingWizard />);
    const backButton = screen.getByText('Back');
    expect(backButton).toBeDisabled();
  });
});
