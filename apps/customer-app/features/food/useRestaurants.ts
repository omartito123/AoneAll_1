import { useQuery } from '@tanstack/react-query';

import { restaurants } from '@/constants/mockData';

export function useRestaurants() {
  return useQuery({
    queryKey: ['restaurants'],
    queryFn: async () => restaurants,
  });
}
