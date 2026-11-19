export const getSummaryTitle = (count: number): string =>
  `Please fix ${count === 1 ? "1 thing" : `${count} things`} before publishing`;
