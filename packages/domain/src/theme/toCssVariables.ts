import type { ThemeTokens } from "./deriveTheme.types";

export const toCssVariables = (tokens: ThemeTokens): string =>
  `:root{${Object.entries(tokens)
    .map(([name, value]) => `${name}:${value}`)
    .join(";")}}`;
