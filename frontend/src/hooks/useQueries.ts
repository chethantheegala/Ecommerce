import { useActor } from './useActor';

// This file is for React Query hooks that interact with the backend
// Currently, the backend has no methods, so no queries are needed
// Add custom hooks here as backend functionality is implemented

export function useBackendQueries() {
  const { actor, isFetching } = useActor();
  
  // Example structure for future queries:
  // return useQuery({
  //   queryKey: ['data'],
  //   queryFn: async () => {
  //     if (!actor) return [];
  //     return actor.getData();
  //   },
  //   enabled: !!actor && !isFetching,
  // });

  return { actor, isFetching };
}
