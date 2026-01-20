import { render, screen, fireEvent } from '@testing-library/react';
import { SEOFields } from '@/components/content/seo-fields';

describe('SEOFields', () => {
  const mockOnChange = jest.fn();
  const defaultSEO = {
    meta_title: '',
    meta_description: '',
    keywords: [],
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders SEO fields', () => {
    render(<SEOFields value={defaultSEO} onChange={mockOnChange} />);
    
    expect(screen.getByLabelText(/meta title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/meta description/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/keywords/i)).toBeInTheDocument();
  });

  it('updates meta title', () => {
    render(<SEOFields value={defaultSEO} onChange={mockOnChange} />);
    
    const input = screen.getByLabelText(/meta title/i);
    fireEvent.change(input, { target: { value: 'Test Title' } });
    
    expect(mockOnChange).toHaveBeenCalledWith({
      ...defaultSEO,
      meta_title: 'Test Title',
    });
  });

  it('adds keywords', () => {
    render(<SEOFields value={defaultSEO} onChange={mockOnChange} />);
    
    const keywordInput = screen.getByLabelText(/keywords/i);
    const addButton = screen.getByText(/add/i);
    
    fireEvent.change(keywordInput, { target: { value: 'keyword1' } });
    fireEvent.click(addButton);
    
    expect(mockOnChange).toHaveBeenCalledWith({
      ...defaultSEO,
      keywords: ['keyword1'],
    });
  });

  it('removes keywords', () => {
    const seoWithKeywords = {
      ...defaultSEO,
      keywords: ['keyword1', 'keyword2'],
    };
    
    render(<SEOFields value={seoWithKeywords} onChange={mockOnChange} />);
    
    const removeButtons = screen.getAllByRole('button', { name: '' });
    fireEvent.click(removeButtons[0]);
    
    expect(mockOnChange).toHaveBeenCalledWith({
      ...seoWithKeywords,
      keywords: ['keyword2'],
    });
  });
});
