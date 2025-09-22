import { useQuery } from '@tanstack/react-query';
const { VITE_API_ENDPOINT: API_ENDPOINT } = import.meta.env;

export type Parcel = {
  id: number;
  completed: boolean;
};

/**
 * Fetch parcel by a dynamic resource, auto-retry 2 times in case of a network error and cache the data for 1 minute.
 */
async function fetchParcel(resource: string): Promise<Parcel> {
  const res = await fetch(`${API_ENDPOINT}${resource}`);
  if (!res.ok) {
    throw new Error('Failed to fetch parcel');
  }
  const data: Parcel = await res.json();
  return { id: data.id, completed: data.completed };
}

export function useParcel(resource: string) {
  return useQuery<Parcel>({
    retry: 2,
    staleTime: 1000 * 60,
    queryKey: ['parcel', resource],
    queryFn: () => fetchParcel(resource),
  });
}
