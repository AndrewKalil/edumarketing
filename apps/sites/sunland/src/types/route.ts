// What a route tells the shell about itself.
export interface RouteHandle {
  title?: string;
  // For pages named after what they loaded.
  getTitle?: (data: unknown) => string | undefined;
}
