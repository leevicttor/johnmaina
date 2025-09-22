import { useParcel } from '../hooks/useParcel';

export default function ParcelStatus() {
  const { data, error, isError, refetch, isLoading, isFetching } =
    useParcel('todos/1');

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
              <span className='text-green-600'>Delivered</span>
            ) : (
              <span className='text-yellow-600'>Pending</span>
            )}
          </p>
        </div>
      )}
      <button
        disabled={isFetching}
        onClick={() => refetch()}
        className='px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition cursor-pointer'
      >
        {isFetching ? 'Refreshing...' : 'Refresh'}
      </button>
    </div>
  );
}
