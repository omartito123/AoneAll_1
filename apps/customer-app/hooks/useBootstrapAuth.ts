import { useEffect } from 'react';

import { useAuthStore } from '@/store/authStore';

export function useBootstrapAuth() {
  const hydrate = useAuthStore((s) => s.hydrate);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);
}
