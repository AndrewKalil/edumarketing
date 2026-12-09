import { CardSection, ImageAspectRatio, ImageField, TextField } from "~components";
import { SCHOOL_YEARS_TABLE, SchoolYearField } from "~services";

import { THEME_OF_YEAR_CARD_COPY } from "./ThemeOfYearCard.constants";
import type { ThemeOfYearCardProps } from "./ThemeOfYearCard.types";

// The hero headline of the website: the current school year's theme and where it comes from.
export const ThemeOfYearCard = (props: ThemeOfYearCardProps) => {
  const { currentYear } = props;

  return (
    <CardSection variant="sheet" title={THEME_OF_YEAR_CARD_COPY.title} description={THEME_OF_YEAR_CARD_COPY.description}>
      {currentYear ? (
        <>
          <TextField
            label={THEME_OF_YEAR_CARD_COPY.theme}
            tableName={SCHOOL_YEARS_TABLE}
            rowId={currentYear.id}
            field={SchoolYearField.ThemeText}
            effectiveValue={currentYear.themeText}
            placeholder={THEME_OF_YEAR_CARD_COPY.themePlaceholder}
          />
          <TextField
            label={THEME_OF_YEAR_CARD_COPY.reference}
            tableName={SCHOOL_YEARS_TABLE}
            rowId={currentYear.id}
            field={SchoolYearField.ThemeReference}
            effectiveValue={currentYear.themeReference}
            placeholder={THEME_OF_YEAR_CARD_COPY.referencePlaceholder}
          />
          <ImageField
            label={THEME_OF_YEAR_CARD_COPY.backgroundPhoto}
            tableName={SCHOOL_YEARS_TABLE}
            rowId={currentYear.id}
            field={SchoolYearField.HeroMediaId}
            effectiveValue={currentYear.heroMediaId}
            aspectRatio={ImageAspectRatio.Wide}
          />
        </>
      ) : (
        <p className="m-0 text-sm text-[color:var(--color-muted)]">{THEME_OF_YEAR_CARD_COPY.noCurrentYear}</p>
      )}
    </CardSection>
  );
};
