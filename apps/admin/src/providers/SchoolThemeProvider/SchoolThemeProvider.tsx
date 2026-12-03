import { ThemeProvider } from "@kalortech/shared-components";

import { useSchoolTheme } from "./SchoolThemeProvider.hooks";
import type { SchoolThemeProviderProps } from "./SchoolThemeProvider.types";

export const SchoolThemeProvider = (props: SchoolThemeProviderProps) => {
  const { children } = props;
  const { brandTokens } = useSchoolTheme();

  return (
    <ThemeProvider defaultMode="light" brandTokens={brandTokens}>
      {children}
    </ThemeProvider>
  );
};
