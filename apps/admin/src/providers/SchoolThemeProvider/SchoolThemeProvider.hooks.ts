import { useEffect, useLayoutEffect, useMemo } from "react";
import { toAntdTheme } from "@edumarketing/domain";
import { useParams } from "react-router-dom";

import { PLATFORM_THEME_TOKENS, SCHOOL_SLUG_PARAM } from "~constants";
import { useCurrentSchool, useSchoolFavicon } from "~hooks";
import { applyCssVariables, getRememberedThemeTokens, resolveThemeTokens, saveRememberedThemeTokens } from "~utils";

// The published brand of the school in the URL, on :root for our styles and as antd tokens.
export const useSchoolTheme = () => {
  const { school } = useCurrentSchool();
  useSchoolFavicon();
  const schoolSlug = useParams()[SCHOOL_SLUG_PARAM] ?? "";
  const tokens = useMemo(() => {
    if (school) return resolveThemeTokens(school.schoolBranding);
    return getRememberedThemeTokens(schoolSlug) ?? PLATFORM_THEME_TOKENS;
  }, [school, schoolSlug]);
  const brandTokens = useMemo(() => toAntdTheme(tokens).token, [tokens]);

  // Layout effect: the colours are in place before the screen paints.
  useLayoutEffect(() => applyCssVariables(document.documentElement, tokens), [tokens]);

  useEffect(() => {
    if (school) saveRememberedThemeTokens(schoolSlug, tokens);
  }, [school, schoolSlug, tokens]);

  return { brandTokens };
};
