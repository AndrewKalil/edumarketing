import type { Honour } from "~services";

export interface HonourFeaturedFieldProps {
  honour: Honour;
  featuredCount: number;
  featuredMax: number;
  // True when the cap is reached and this honour is not one of the featured.
  isBlocked: boolean;
}
