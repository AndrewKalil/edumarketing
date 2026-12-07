import { MediaBucket } from "@edumarketing/domain";

import { getMediaPublicUrl } from "~services";

import { useCurrentSchool } from "./useCurrentSchool";

// The published logo of the school in the URL; null while it has none.
export const useSchoolLogoUrl = (): string | null => {
  const { school } = useCurrentSchool();
  const path = school?.schoolBranding?.crestPath;
  return path ? getMediaPublicUrl(MediaBucket.Images, path) : null;
};
