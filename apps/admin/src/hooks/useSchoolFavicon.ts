import { useEffect } from "react";

import { EMPTY_ICON_URL, ICON_SELECTOR } from "./useSchoolFavicon.constants";
import { useSchoolLogoUrl } from "./useSchoolLogoUrl";

// The browser tab shows the school's logo for as long as its screens are open.
export const useSchoolFavicon = (): void => {
  const logoUrl = useSchoolLogoUrl();

  useEffect(() => {
    const link =
      document.head.querySelector<HTMLLinkElement>(ICON_SELECTOR) ??
      document.head.appendChild(Object.assign(document.createElement("link"), { rel: "icon" }));
    link.href = logoUrl ?? EMPTY_ICON_URL;
    return () => {
      link.href = EMPTY_ICON_URL;
    };
  }, [logoUrl]);
};
