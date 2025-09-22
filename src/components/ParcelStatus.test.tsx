import ParcelStatus from './ParcelStatus';
import { useParcel } from '../hooks/useParcel';
import { render, screen, fireEvent } from '@testing-library/react';
import { it, vi, expect, type Mock, describe, beforeEach } from 'vitest';

vi.mock('../hooks/useParcel', function () {
  return { useParcel: vi.fn() };
});

describe('ParcelStatus', function () {
  const result = {
    error: null,
    isError: false,
    isLoading: true,
    data: undefined,
    refetch: vi.fn(),
    isFetching: false,
  };
  beforeEach(function () {
    vi.clearAllMocks();
  });
  const useParcelMock = useParcel as Mock;

  it('renders loading state', function () {
    useParcelMock.mockReturnValue(result);
    render(<ParcelStatus />);
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it('renders error state', function () {
    const mockError = new Error('Network error');
    useParcelMock.mockReturnValue({
      ...result,
      isError: true,
      isLoading: false,
      error: mockError,
    });

    render(<ParcelStatus />);
    expect(screen.getByText(/error: network error/i)).toBeInTheDocument();
  });

  it('renders success state with delivered parcel', function () {
    useParcelMock.mockReturnValue({
      ...result,
      isLoading: false,
      data: { id: 1, completed: true },
    });
    render(<ParcelStatus />);
    expect(screen.getByText(/delivered/i)).toBeInTheDocument();
    expect(screen.getByText(/parcel id:/i)).toBeInTheDocument();
  });

  it('renders success state with pending parcel', function () {
    useParcelMock.mockReturnValue({
      ...result,
      isLoading: false,
      data: { id: 2, completed: false },
    });
    render(<ParcelStatus />);
    expect(screen.getByText(/pending/i)).toBeInTheDocument();
    expect(screen.getByText(/parcel id:/i)).toBeInTheDocument();
  });

  it('calls refetch when Refresh button is clicked', function () {
    const refetchMock = vi.fn();
    useParcelMock.mockReturnValue({
      ...result,
      isLoading: false,
      refetch: refetchMock,
      data: { id: 3, completed: false },
    });
    render(<ParcelStatus />);
    fireEvent.click(screen.getByText(/refresh/i));
    expect(refetchMock).toHaveBeenCalled();
  });

  it('disables Refresh button when fetching', function () {
    useParcelMock.mockReturnValue({
      ...result,
      isLoading: false,
      isFetching: true,
      data: { id: 4, completed: true },
    });
    render(<ParcelStatus />);
    const button = screen.getByRole('button', { name: /refreshing/i });
    expect(button).toBeDisabled();
  });
});
