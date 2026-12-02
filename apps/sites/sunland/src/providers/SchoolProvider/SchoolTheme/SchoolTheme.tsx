import { useLayoutEffect, useMemo } from "react";
import { useMatches } from "react-router-dom";

import { useIsHydrated } from "~hooks";
import { getRouteTitle } from "~utils";

import { THEME_STYLE_ID } from "./SchoolTheme.constants";
import { getDocumentHead, upsertHeadElement } from "./SchoolTheme.utils";
import type { SchoolThemeProps } from "./SchoolTheme.types";

// Keeps the head in step after the page loads, so a newly published brand shows without a rebuild.
export const SchoolTheme = (props: SchoolThemeProps) => {
  const { school } = props;
  const matches = useMatches();
  const isHydrated = useIsHydrated();
  const match = matches[matches.length - 1];
  const pageTitle = getRouteTitle({ handle: match?.handle, data: match?.data });
  const head = useMemo(() => getDocumentHead({ school, pageTitle }), [school, pageTitle]);

  useLayoutEffect(() => {
    if (!isHydrated) return;
    document.title = head.title;
    upsertHeadElement({ selector: `#${THEME_STYLE_ID}`, tag: "style", attributes: { id: THEME_STYLE_ID } }).textContent =
      head.themeCss;
    upsertHeadElement({
      selector: 'meta[name="theme-color"]',
      tag: "meta",
      attributes: { name: "theme-color", content: head.themeColor },
    });
    if (head.faviconUrl) {
      upsertHeadElement({ selector: 'link[rel="icon"]', tag: "link", attributes: { rel: "icon", href: head.faviconUrl } });
    }
  }, [head, isHydrated]);

  return null;
};
