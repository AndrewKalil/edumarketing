import { ANNOUNCEMENTS_TABLE, AnnouncementField } from "~services";

import { MarkdownField, TextField } from "../../fields";
import { ComposerAuthor } from "../ComposerAuthor";
import { COMPOSER_BODY_ROWS, COMPOSER_FIELDS_COPY } from "./ComposerFields.constants";
import type { ComposerFieldsProps } from "./ComposerFields.types";

export const ComposerFields = (props: ComposerFieldsProps) => {
  const { announcement } = props;
  const { id, title, subtitle, bodyMd } = announcement;

  return (
    <div className="flex flex-col gap-4">
      <ComposerAuthor />
      <TextField
        label={COMPOSER_FIELDS_COPY.headlineLabel}
        tableName={ANNOUNCEMENTS_TABLE}
        rowId={id}
        field={AnnouncementField.Title}
        effectiveValue={title === "" ? null : title}
        placeholder={COMPOSER_FIELDS_COPY.headlinePlaceholder}
      />
      <TextField
        label={COMPOSER_FIELDS_COPY.subtitleLabel}
        tableName={ANNOUNCEMENTS_TABLE}
        rowId={id}
        field={AnnouncementField.Subtitle}
        effectiveValue={subtitle === "" ? null : subtitle}
        placeholder={COMPOSER_FIELDS_COPY.subtitlePlaceholder}
      />
      <MarkdownField
        label={COMPOSER_FIELDS_COPY.bodyLabel}
        tableName={ANNOUNCEMENTS_TABLE}
        rowId={id}
        field={AnnouncementField.BodyMd}
        effectiveValue={bodyMd === "" ? null : bodyMd}
        placeholder={COMPOSER_FIELDS_COPY.bodyPlaceholder}
        rows={COMPOSER_BODY_ROWS}
      />
    </div>
  );
};
