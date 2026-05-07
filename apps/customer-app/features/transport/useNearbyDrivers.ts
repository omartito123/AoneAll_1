import { useQuery } from '@tanstack/react-query';

import { apiClient } from '@/services/api/client';

export function useNearbyDrivers() {
  return useQuery({
    queryKey: ['nearbyDrivers'],
    queryFn: async () => {
      const { data } = await apiClient.get('/transport/drivers');
      return data;
    },
  });
}
