import { Alert } from "antd";

import { ANNOUNCEMENTS_TABLE, AnnouncementField } from "~services";

import { DateTimeField } from "../../fields";
import { COMPOSER_SCHEDULE_COPY } from "./ComposerSchedule.constants";
import type { ComposerScheduleProps } from "./ComposerSchedule.types";

export const ComposerSchedule = (props: ComposerScheduleProps) => {
  const { announcement, hasOtherLivePinned } = props;
  const { id, publishAt, expiresAt, isPinned } = announcement;

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <DateTimeField
          label={COMPOSER_SCHEDULE_COPY.publishAtLabel}
          tableName={ANNOUNCEMENTS_TABLE}
          rowId={id}
          field={AnnouncementField.PublishAt}
          effectiveValue={publishAt}
          isRequired
        />
        <DateTimeField
          label={COMPOSER_SCHEDULE_COPY.expiresAtLabel}
          tableName={ANNOUNCEMENTS_TABLE}
          rowId={id}
          field={AnnouncementField.ExpiresAt}
          effectiveValue={expiresAt}
        />
      </div>
      <p className="m-0 text-sm text-[color:var(--color-muted)]">{COMPOSER_SCHEDULE_COPY.expiresHelp}</p>
      {isPinned && hasOtherLivePinned && <Alert type="warning" showIcon title={COMPOSER_SCHEDULE_COPY.pinWarning} />}
    </div>
  );
};
