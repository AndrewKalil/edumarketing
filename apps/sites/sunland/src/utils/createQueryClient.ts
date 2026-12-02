import { QueryCache, QueryClient } from "@tanstack/react-query";

import { QUERY_RETRY_COUNT, REFETCH_FAILED_WARNING } from "~constants";

// A failed refresh stays quiet for visitors: the built content remains on screen.
export const createQueryClient = (): QueryClient =>
  new QueryClient({
    queryCache: new QueryCache({
      onError: (error) => {
        // eslint-disable-next-line no-console
        console.warn(REFETCH_FAILED_WARNING, error.message);
      },
    }),
    defaultOptions: { queries: { retry: QUERY_RETRY_COUNT, refetchOnWindowFocus: false } },
  });
