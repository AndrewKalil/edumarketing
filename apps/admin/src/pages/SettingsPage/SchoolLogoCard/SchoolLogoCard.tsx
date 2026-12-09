import { CardSection, ImageAspectRatio, ImageField, ImageInputVariant } from "~components";
import { SCHOOL_BRANDING_CREST_FIELD, SCHOOL_BRANDING_TABLE } from "~services";

import { SCHOOL_LOGO_CARD_COPY } from "./SchoolLogoCard.constants";
import type { SchoolLogoCardProps } from "./SchoolLogoCard.types";

export const SchoolLogoCard = (props: SchoolLogoCardProps) => {
  const { branding } = props;
  const { schoolId, crestMediaId } = branding;

  return (
    <CardSection variant="sheet" title={SCHOOL_LOGO_CARD_COPY.title} description={SCHOOL_LOGO_CARD_COPY.description}>
      <ImageField
        label={SCHOOL_LOGO_CARD_COPY.label}
        tableName={SCHOOL_BRANDING_TABLE}
        rowId={schoolId}
        field={SCHOOL_BRANDING_CREST_FIELD}
        effectiveValue={crestMediaId}
        aspectRatio={ImageAspectRatio.Square}
        variant={ImageInputVariant.Logo}
      />
      <p className="m-0 text-sm text-[color:var(--color-muted)]">{SCHOOL_LOGO_CARD_COPY.help}</p>
    </CardSection>
  );
};
