import { resolveBrandTheme } from "@edumarketing/domain";
import type { ThemeTokens } from "@edumarketing/domain";

import { PLATFORM_THEME_TOKENS, THEME_TOKENS_STORAGE_KEY_PREFIX } from "~constants";

import { DERIVED_THEME_WARNING, TOKEN_NAME_PATTERN, TOKEN_VALUE_PATTERN } from "./theme.constants";
import type { ResolveThemeTokensInput } from "./theme.types";

const toSafeTokens = (tokens: Record<string, string>): ThemeTokens =>
  Object.fromEntries(
    Object.entries(tokens).filter(([name, value]) => TOKEN_NAME_PATTERN.test(name) && TOKEN_VALUE_PATTERN.test(value)),
  ) as ThemeTokens;

// Same order as the public site: stored tokens, else derived from the brand, else the neutral theme.
export const resolveThemeTokens = (input: ResolveThemeTokensInput | null): ThemeTokens => {
  if (!input) return PLATFORM_THEME_TOKENS;
  if (Object.keys(input.themeTokens).length > 0) return toSafeTokens(input.themeTokens);
  // eslint-disable-next-line no-console
  console.warn(DERIVED_THEME_WARNING);
  const { tokens } = resolveBrandTheme({
    primary: input.brandPrimary,
    accent: input.brandAccent,
    overrides: input.themeOverrides,
  });
  return toSafeTokens(tokens);
};

// Sets the tokens on one element; returns the undo.
export const applyCssVariables = (element: HTMLElement, tokens: ThemeTokens): (() => void) => {
  const entries = Object.entries(tokens);
  entries.forEach(([name, value]) => element.style.setProperty(name, value));
  return () => entries.forEach(([name]) => element.style.removeProperty(name));
};

// The school's last colours, so a reload does not start in the neutral theme while the school is fetched.
export const getRememberedThemeTokens = (schoolSlug: string): ThemeTokens | null => {
  try {
    const stored = localStorage.getItem(`${THEME_TOKENS_STORAGE_KEY_PREFIX}:${schoolSlug}`);
    return stored ? toSafeTokens(JSON.parse(stored) as Record<string, string>) : null;
  } catch {
    return null;
  }
};

export const saveRememberedThemeTokens = (schoolSlug: string, tokens: ThemeTokens): void => {
  try {
    localStorage.setItem(`${THEME_TOKENS_STORAGE_KEY_PREFIX}:${schoolSlug}`, JSON.stringify(tokens));
  } catch {
    // Storage unavailable: the next load starts in the neutral theme.
  }
};
