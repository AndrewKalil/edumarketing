export interface SubscribeLinksInput {
  siteUrl: string | undefined;
  calendarName: string;
}

export interface SubscribeLinks {
  feed: string;
  apple: string;
  google: string;
  outlook: string;
}
