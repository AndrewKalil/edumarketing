import { useQuery } from "@tanstack/react-query";
import { useLoaderData } from "react-router-dom";
import type { QueryKey } from "@tanstack/react-query";

import type { PageData } from "~utils";

interface UsePageDataOptions<TData> {
  queryKey: QueryKey;
  queryFn: () => Promise<TData>;
  // The caller shows its own message when nothing could be read.
  handlesFailure?: boolean;
}

// Seeds the query with what the loader (or the build) read, then always refreshes in the browser.
export const usePageData = <TData>(options: UsePageDataOptions<TData>): TData | undefined => {
  const { queryKey, queryFn, handlesFailure = false } = options;
  const loaded = useLoaderData<PageData<TData> | null>();
  const { data } = useQuery({
    queryKey,
    queryFn,
    initialData: loaded?.data,
    initialDataUpdatedAt: 0,
    // Content already on screen stays there; only an empty page goes to the error screen.
    throwOnError: (_error, query) => !handlesFailure && query.state.data === undefined,
  });
  return data as TData | undefined;
};
