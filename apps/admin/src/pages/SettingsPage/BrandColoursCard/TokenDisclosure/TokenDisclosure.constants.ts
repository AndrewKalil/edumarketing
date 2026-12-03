import { CONTRAST_PAIRS } from "@edumarketing/domain";

export const TOKEN_DISCLOSURE_COPY = {
  title: "See all generated colours",
  passing: `All ${CONTRAST_PAIRS.length} contrast checks pass.`,
};

export const TOKEN_DISCLOSURE_KEY = "tokens";
// The "-rgb" tokens repeat a colour as numbers, so they have no swatch of their own.
export const RGB_TOKEN_SUFFIX = "-rgb";
