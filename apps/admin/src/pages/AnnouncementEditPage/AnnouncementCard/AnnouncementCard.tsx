import { Button, Card } from "antd";

import { MarkdownField, TextField } from "~components";
import { ANNOUNCEMENTS_TABLE, AnnouncementField } from "~services";

import { ANNOUNCEMENT_BODY_ROWS, ANNOUNCEMENT_CARD_COPY } from "./AnnouncementCard.constants";
import { useAnnouncementSlug } from "./AnnouncementCard.hooks";
import type { AnnouncementCardProps } from "./AnnouncementCard.types";

export const AnnouncementCard = (props: AnnouncementCardProps) => {
  const { announcement, otherSlugs } = props;
  const { id, title, slug, bodyMd } = announcement;
  const { isSlugTaken, suggestedSlug, onResetSlugHandler } = useAnnouncementSlug({ announcement, otherSlugs });

  return (
    <Card title={ANNOUNCEMENT_CARD_COPY.title}>
      <div className="flex flex-col gap-4">
        <TextField
          label={ANNOUNCEMENT_CARD_COPY.titleLabel}
          tableName={ANNOUNCEMENTS_TABLE}
          rowId={id}
          field={AnnouncementField.Title}
          effectiveValue={title}
          isRequired
        />
        <div className="flex flex-col gap-1">
          <TextField
            label={ANNOUNCEMENT_CARD_COPY.slugLabel}
            tableName={ANNOUNCEMENTS_TABLE}
            rowId={id}
            field={AnnouncementField.Slug}
            effectiveValue={slug}
            isRequired
          />
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span>{`${ANNOUNCEMENT_CARD_COPY.slugPreviewPrefix}${slug}`}</span>
            <Button type="link" size="small" onClick={onResetSlugHandler}>
              {ANNOUNCEMENT_CARD_COPY.resetSlug}
            </Button>
          </div>
          {isSlugTaken && (
            <p role="alert" className="m-0 text-sm text-red-600">
              {`${ANNOUNCEMENT_CARD_COPY.slugTaken} "${suggestedSlug}".`}
            </p>
          )}
        </div>
        <MarkdownField
          label={ANNOUNCEMENT_CARD_COPY.bodyLabel}
          tableName={ANNOUNCEMENTS_TABLE}
          rowId={id}
          field={AnnouncementField.BodyMd}
          effectiveValue={bodyMd}
          placeholder={ANNOUNCEMENT_CARD_COPY.bodyPlaceholder}
          rows={ANNOUNCEMENT_BODY_ROWS}
          isRequired
        />
      </div>
    </Card>
  );
};
