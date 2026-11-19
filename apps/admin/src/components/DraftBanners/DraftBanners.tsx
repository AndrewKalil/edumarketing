import { BANNER_COMPONENTS } from "./DraftBanners.constants";
import { useDraftBanners } from "./DraftBanners.hooks";

// One banner at a time, chosen by priority (see getBannerKey). Mounted once in the shell above the page.
export const DraftBanners = () => {
  const { bannerKey } = useDraftBanners();

  if (bannerKey === null) return null;

  const Banner = BANNER_COMPONENTS[bannerKey];
  return <Banner />;
};
