import { render, screen } from '@testing-library/react';
import { WelcomeStep } from '@/components/onboarding/steps/welcome-step';

describe('WelcomeStep', () => {
  const mockOnNext = jest.fn();

  it('renders welcome message', () => {
    render(<WelcomeStep onNext={mockOnNext} />);
    expect(screen.getByText('Welcome to WestWP!')).toBeInTheDocument();
  });

  it('renders feature cards', () => {
    render(<WelcomeStep onNext={mockOnNext} />);
    expect(screen.getByText('AI-Powered Insights')).toBeInTheDocument();
    expect(screen.getByText('Multi-Site Management')).toBeInTheDocument();
    expect(screen.getByText('Automated Actions')).toBeInTheDocument();
    expect(screen.getByText('Secure & Reliable')).toBeInTheDocument();
  });

  it('calls onNext when Get Started is clicked', () => {
    render(<WelcomeStep onNext={mockOnNext} />);
    const button = screen.getByText('Get Started');
    button.click();
    expect(mockOnNext).toHaveBeenCalled();
  });
});
