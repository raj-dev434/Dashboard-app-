import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { AIPostForm } from '@/components/content/ai-post-form';
import { useGenerateAIPost } from '@/lib/hooks/use-ai-post';

jest.mock('@/lib/hooks/use-ai-post', () => ({
  useGenerateAIPost: jest.fn(),
  useAIGenerationStatus: jest.fn(() => ({ data: null })),
  useGeneratedContent: jest.fn(() => ({ data: null })),
}));

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    back: jest.fn(),
  }),
}));

describe('AIPostForm', () => {
  const mockMutateAsync = jest.fn();
  const mockUseGenerateAIPost = useGenerateAIPost as jest.MockedFunction<typeof useGenerateAIPost>;

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseGenerateAIPost.mockReturnValue({
      mutateAsync: mockMutateAsync,
      isPending: false,
    } as any);
  });

  it('renders AI post form', () => {
    render(<AIPostForm siteId="test-site-id" />);
    
    expect(screen.getByText(/generate ai post/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/topic/i)).toBeInTheDocument();
    expect(screen.getByText(/generate/i)).toBeInTheDocument();
  });

  it('submits form with correct data', async () => {
    mockMutateAsync.mockResolvedValue({
      id: 'post-id',
      status: 'generating',
      estimated_completion: new Date().toISOString(),
      credits_used: 1,
    });

    render(<AIPostForm siteId="test-site-id" />);
    
    const topicInput = screen.getByLabelText(/topic/i);
    fireEvent.change(topicInput, { target: { value: 'Test Topic' } });
    
    const generateButton = screen.getByText(/generate/i);
    fireEvent.click(generateButton);

    await waitFor(() => {
      expect(mockMutateAsync).toHaveBeenCalledWith({
        siteId: 'test-site-id',
        data: expect.objectContaining({
          topic: 'Test Topic',
        }),
      });
    });
  });
});
