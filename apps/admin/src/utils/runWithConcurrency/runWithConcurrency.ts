import type { RunWithConcurrencyOptions } from "./runWithConcurrency.types";

// Runs the worker over the items with at most `limit` in flight. Each item's outcome is independent.
export const runWithConcurrency = async <TItem>(options: RunWithConcurrencyOptions<TItem>): Promise<void> => {
  const { items, limit, worker } = options;
  let nextIndex = 0;
  const runNext = async (): Promise<void> => {
    while (nextIndex < items.length) {
      const item = items[nextIndex];
      nextIndex += 1;
      await worker(item);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, runNext));
};
