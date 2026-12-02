export interface PageData<TData> {
  data: TData;
  // When the data was read. Built pages can be hours old.
  loadedAt: string;
}
