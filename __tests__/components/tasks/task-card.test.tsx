import { render, screen, fireEvent } from '@testing-library/react';
import { TaskCard } from '@/components/tasks/task-card';
import { useUpdateTaskStatus } from '@/lib/hooks/use-tasks';

jest.mock('@/lib/hooks/use-tasks', () => ({
  useUpdateTaskStatus: jest.fn(),
}));

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}));

describe('TaskCard', () => {
  const mockTask = {
    id: '1',
    title: 'Test Task',
    description: 'Test Description',
    status: 'todo' as const,
    priority: 'high' as const,
    site_id: 'site-1',
    created_at: new Date().toISOString(),
  };

  const mockMutateAsync = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useUpdateTaskStatus as jest.Mock).mockReturnValue({
      mutateAsync: mockMutateAsync,
    });
  });

  it('renders task card', () => {
    render(<TaskCard task={mockTask} />);
    
    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
  });

  it('updates status when checkbox is clicked', async () => {
    mockMutateAsync.mockResolvedValue({});
    
    render(<TaskCard task={mockTask} />);
    
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    
    expect(mockMutateAsync).toHaveBeenCalledWith({
      taskId: '1',
      status: 'done',
    });
  });
});
