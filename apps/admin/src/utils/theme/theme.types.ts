export interface ResolveThemeTokensInput {
  themeTokens: Record<string, string>;
  brandPrimary: string;
  brandAccent: string | null;
  themeOverrides: Record<string, string>;
}
