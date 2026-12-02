// Fills columns top to bottom, so the order reads down then across.
export const splitIntoColumns = <TItem>(items: TItem[], columns: number): TItem[][] => {
  const size = Math.ceil(items.length / columns);
  return Array.from({ length: columns }, (_, index) => items.slice(index * size, (index + 1) * size)).filter(
    (column) => column.length > 0,
  );
};
