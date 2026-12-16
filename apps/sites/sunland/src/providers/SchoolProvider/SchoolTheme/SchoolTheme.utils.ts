import { resolveBrandTheme, toCssVariables } from "@edumarketing/domain";
import type { ThemeTokens } from "@edumarketing/domain";

import { getImageUrl } from "~services";
import type { School } from "~services";
import type { SocialPreview } from "~types";

import {
  DERIVED_THEME_WARNING,
  EMPTY_ICON_URL,
  MISSING_BRAND_ERROR,
  OPEN_GRAPH_TYPE,
  THEME_STYLE_ID,
  TOKEN_NAME_PATTERN,
  TOKEN_VALUE_PATTERN,
} from "./SchoolTheme.constants";
import type { DocumentHead, DocumentHeadInput } from "./SchoolTheme.types";

const toSafeTokens = (tokens: Record<string, string>): ThemeTokens =>
  Object.fromEntries(
    Object.entries(tokens).filter(([name, value]) => TOKEN_NAME_PATTERN.test(name) && TOKEN_VALUE_PATTERN.test(value)),
  ) as ThemeTokens;

// Stored tokens win; a school that has none yet gets them derived from its brand colours.
export const getThemeTokens = (school: School): ThemeTokens => {
  if (Object.keys(school.themeTokens).length > 0) return toSafeTokens(school.themeTokens);
  if (!school.brandPrimary) throw new Error(MISSING_BRAND_ERROR);
  // eslint-disable-next-line no-console
  console.warn(DERIVED_THEME_WARNING);
  const { tokens } = resolveBrandTheme({
    primary: school.brandPrimary,
    accent: school.brandAccent,
    overrides: school.themeOverrides,
  });
  return toSafeTokens(tokens);
};

export const getDocumentHead = (input: DocumentHeadInput): DocumentHead => {
  const { school, pageTitle, social } = input;
  const tokens = getThemeTokens(school);
  return {
    title: pageTitle ? `${pageTitle} | ${school.name}` : school.name,
    themeCss: toCssVariables(tokens),
    themeColor: tokens["--color-primary"],
    faviconUrl: school.crestPath ? getImageUrl(school.crestPath) : EMPTY_ICON_URL,
    siteName: school.name,
    social: social ?? null,
  };
};

const escapeHtml = (value: string): string =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const renderOpenGraph = (siteName: string, social: SocialPreview): string =>
  Object.entries({
    "og:type": OPEN_GRAPH_TYPE,
    "og:site_name": siteName,
    "og:title": social.title,
    "og:description": social.description,
    "og:image": social.imageUrl,
  })
    .map(([property, content]) => (content ? `<meta property="${property}" content="${escapeHtml(content)}">` : ""))
    .join("");

// The head of a pre-rendered page: colours are there before the first paint.
export const renderDocumentHead = (head: DocumentHead): string =>
  [
    `<title>${escapeHtml(head.title)}</title>`,
    `<style id="${THEME_STYLE_ID}">${head.themeCss}</style>`,
    `<meta name="theme-color" content="${escapeHtml(head.themeColor)}">`,
    head.faviconUrl ? `<link rel="icon" href="${escapeHtml(head.faviconUrl)}">` : "",
    head.social ? renderOpenGraph(head.siteName, head.social) : "",
  ].join("");

// Browser only.
export const upsertHeadElement = (options: { selector: string; tag: string; attributes: Record<string, string> }): Element => {
  const { selector, tag, attributes } = options;
  const element = document.head.querySelector(selector) ?? document.head.appendChild(document.createElement(tag));
  Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
  return element;
};
