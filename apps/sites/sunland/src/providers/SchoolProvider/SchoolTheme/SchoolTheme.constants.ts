export const THEME_STYLE_ID = "school-theme";

export const TOKEN_NAME_PATTERN = /^--color-[a-z0-9-]+$/;
// Hex, rgb triplets and colour functions. Anything that could close the style block is refused.
export const TOKEN_VALUE_PATTERN = /^[#a-zA-Z0-9(),.%\s/-]+$/;

export const DERIVED_THEME_WARNING = "No stored theme tokens; deriving the colours from the brand colours.";
export const MISSING_BRAND_ERROR = "The school has no brand colour. Save its brand in the admin first.";
// A school without a crest gets an empty icon, so the browser does not request a missing file.
export const EMPTY_ICON_URL = "data:,";

export const OPEN_GRAPH_TYPE = "article";
