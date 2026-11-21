export interface RunWithConcurrencyOptions<TItem> {
  items: TItem[];
  limit: number;
  worker: (item: TItem) => Promise<void>;
}
