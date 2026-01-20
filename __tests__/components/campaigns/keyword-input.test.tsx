import { render, screen, fireEvent } from '@testing-library/react';
import { KeywordInput } from '@/components/campaigns/keyword-input';

describe('KeywordInput', () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders keyword input', () => {
    render(<KeywordInput keywords={[]} onChange={mockOnChange} />);
    
    expect(screen.getByPlaceholderText(/enter keyword/i)).toBeInTheDocument();
  });

  it('adds keyword on button click', () => {
    render(<KeywordInput keywords={[]} onChange={mockOnChange} />);
    
    const input = screen.getByPlaceholderText(/enter keyword/i);
    const addButton = screen.getByText(/add/i);
    
    fireEvent.change(input, { target: { value: 'test keyword' } });
    fireEvent.click(addButton);
    
    expect(mockOnChange).toHaveBeenCalledWith(['test keyword']);
  });

  it('adds keyword on Enter key press', () => {
    render(<KeywordInput keywords={[]} onChange={mockOnChange} />);
    
    const input = screen.getByPlaceholderText(/enter keyword/i);
    
    fireEvent.change(input, { target: { value: 'test keyword' } });
    fireEvent.keyPress(input, { key: 'Enter', code: 'Enter' });
    
    expect(mockOnChange).toHaveBeenCalledWith(['test keyword']);
  });

  it('displays existing keywords as badges', () => {
    render(<KeywordInput keywords={['keyword1', 'keyword2']} onChange={mockOnChange} />);
    
    expect(screen.getByText('keyword1')).toBeInTheDocument();
    expect(screen.getByText('keyword2')).toBeInTheDocument();
  });

  it('removes keyword when badge X is clicked', () => {
    render(<KeywordInput keywords={['keyword1', 'keyword2']} onChange={mockOnChange} />);
    
    const removeButtons = screen.getAllByRole('button');
    // Find the remove button (X icon) - it's the last button
    const removeButton = removeButtons[removeButtons.length - 1];
    
    fireEvent.click(removeButton);
    
    expect(mockOnChange).toHaveBeenCalledWith(['keyword1']);
  });
});
