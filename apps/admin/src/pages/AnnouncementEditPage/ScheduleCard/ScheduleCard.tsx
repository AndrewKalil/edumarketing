import { Alert, Card } from "antd";

import { DateTimeField, SwitchField } from "~components";
import { ANNOUNCEMENTS_TABLE, AnnouncementField } from "~services";

import { SCHEDULE_CARD_COPY } from "./ScheduleCard.constants";
import type { ScheduleCardProps } from "./ScheduleCard.types";

export const ScheduleCard = (props: ScheduleCardProps) => {
  const { announcement, hasOtherLivePinned } = props;
  const { id, publishAt, expiresAt, isPinned } = announcement;

  return (
    <Card title={SCHEDULE_CARD_COPY.title}>
      <div className="flex flex-col gap-4">
        <DateTimeField
          label={SCHEDULE_CARD_COPY.publishAtLabel}
          tableName={ANNOUNCEMENTS_TABLE}
          rowId={id}
          field={AnnouncementField.PublishAt}
          effectiveValue={publishAt}
          isRequired
        />
        <div className="flex flex-col gap-1">
          <DateTimeField
            label={SCHEDULE_CARD_COPY.expiresAtLabel}
            tableName={ANNOUNCEMENTS_TABLE}
            rowId={id}
            field={AnnouncementField.ExpiresAt}
            effectiveValue={expiresAt}
          />
          <p className="m-0 text-sm">{SCHEDULE_CARD_COPY.expiresHelp}</p>
        </div>
        <SwitchField
          label={SCHEDULE_CARD_COPY.pinLabel}
          tableName={ANNOUNCEMENTS_TABLE}
          rowId={id}
          field={AnnouncementField.IsPinned}
          effectiveValue={isPinned}
        />
        {isPinned && hasOtherLivePinned && <Alert type="warning" showIcon title={SCHEDULE_CARD_COPY.pinWarning} />}
      </div>
    </Card>
  );
};
