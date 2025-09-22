import { useQuery } from '@tanstack/react-query';
const { VITE_API_ENDPOINT: API_ENDPOINT } = import.meta.env;

type Parcel = {
  id: number;
  completed: boolean;
};

async function fetchParcel(): Promise<Parcel> {
  const res = await fetch(`${API_ENDPOINT}todos/1`);
  if (!res.ok) {
    throw new Error('Failed to fetch parcel');
  }
  const data = await res.json();
  return { id: data.id, completed: data.completed };
}

export default function ParcelStatus() {
  /**
   * This hook will auto-retry 2 times in case of a network error and cache the data for 1 minute
   */
  const { data, error, isError, refetch, isLoading, isFetching } =
    useQuery<Parcel>({
      retry: 2,
      queryFn: fetchParcel,
      staleTime: 1000 * 60,
      queryKey: ['parcel', 1],
    });

  return (
    <div className='max-w-sm mx-auto p-4 rounded-2xl shadow bg-white space-y-3 mt-20 hover:shadow-lg hover:scale-[1.02] transition-transform duration-300'>
      <h2 className='text-xl font-semibold'>📦 Parcel Status</h2>
      {isLoading && <p className='text-gray-500'>Loading...</p>}
      {isError && (
        <p className='text-red-500'>Error: {(error as Error).message}</p>
      )}
      {!isLoading && !isError && data && (
        <div className='space-y-1'>
          <p>
            <span className='font-medium'>Parcel ID:</span> {data.id}
          </p>
          <p>
            <span className='font-medium mr-1'>Delivery Status:</span>
            {data.completed ? (
              <span className='text-green-600'>Delivered ✅</span>
            ) : (
              <span className='text-yellow-600'>In Transit 🚚</span>
            )}
          </p>
        </div>
      )}
      <button
        disabled={isFetching}
        onClick={() => refetch}
        className='px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition cursor-pointer'
      >
        {isFetching ? 'Refreshing...' : 'Refresh'}
      </button>
    </div>
  );
}
