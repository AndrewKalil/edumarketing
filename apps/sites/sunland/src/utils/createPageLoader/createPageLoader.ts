import { LOAD_FAILED_WARNING } from "~constants";

import type { PageData } from "./createPageLoader.types";

// During the build a failure stops the build. In the browser it returns null and the page query tries again.
export const createPageLoader =
  <TData>(fetchData: () => Promise<TData>) =>
  async (): Promise<PageData<TData> | null> => {
    try {
      return { data: await fetchData(), loadedAt: new Date().toISOString() };
    } catch (error) {
      if (typeof window === "undefined") throw error;
      // eslint-disable-next-line no-console
      console.warn(LOAD_FAILED_WARNING, error);
      return null;
    }
  };
