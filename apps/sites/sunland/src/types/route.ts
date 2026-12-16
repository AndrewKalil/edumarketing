import type { School } from "~services";

// What a route tells the shell about itself.
export interface RouteHandle {
  title?: string;
  // For pages named after what they loaded.
  getTitle?: (data: unknown) => string | undefined;
  getSocialPreview?: (data: unknown, school: School) => SocialPreview | undefined;
}

// What a shared link shows: the Open Graph tags of a pre-rendered page.
export interface SocialPreview {
  title: string;
  description: string;
  imageUrl: string | null;
}
