import { FormControlLabel, Input } from "@kalortech/shared-components";

import { CardSection } from "~components";

import { THEME_OF_YEAR_STEP_COPY } from "./ThemeOfYear.constants";
import type { ThemeOfYearProps } from "./ThemeOfYear.types";

// Step 3: the new year's theme, optional.
export const ThemeOfYear = (props: ThemeOfYearProps) => {
  const { values, onChange } = props;
  const { themeText, themeReference } = values;

  return (
    <CardSection title={THEME_OF_YEAR_STEP_COPY.title} description={THEME_OF_YEAR_STEP_COPY.description}>
      <FormControlLabel label={THEME_OF_YEAR_STEP_COPY.theme} name="themeText" layout="vertical">
        <Input
          id="themeText"
          name="themeText"
          value={themeText}
          placeholder={THEME_OF_YEAR_STEP_COPY.themePlaceholder}
          onChange={onChange}
        />
      </FormControlLabel>
      <FormControlLabel label={THEME_OF_YEAR_STEP_COPY.reference} name="themeReference" layout="vertical">
        <Input
          id="themeReference"
          name="themeReference"
          value={themeReference}
          placeholder={THEME_OF_YEAR_STEP_COPY.referencePlaceholder}
          onChange={onChange}
        />
      </FormControlLabel>
    </CardSection>
  );
};
