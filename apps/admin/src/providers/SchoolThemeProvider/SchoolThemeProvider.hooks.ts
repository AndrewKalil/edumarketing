import { useLayoutEffect, useMemo } from "react";
import { toAntdTheme } from "@edumarketing/domain";

import { useCurrentSchool, useSchoolFavicon } from "~hooks";
import { applyCssVariables, resolveThemeTokens } from "~utils";

// The published brand of the school in the URL, on :root for our styles and as antd tokens.
export const useSchoolTheme = () => {
  const { school } = useCurrentSchool();
  useSchoolFavicon();
  const branding = school?.schoolBranding ?? null;
  const tokens = useMemo(() => resolveThemeTokens(branding), [branding]);
  const brandTokens = useMemo(() => toAntdTheme(tokens).token, [tokens]);

  // Layout effect: the colours are in place before the screen paints.
  useLayoutEffect(() => applyCssVariables(document.documentElement, tokens), [tokens]);

  return { brandTokens };
};
