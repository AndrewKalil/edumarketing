import { Tag } from "antd";

import { ACADEMICS_PAGE_COPY } from "../AcademicsPage.constants";
import type { AcademicsBadgesProps } from "../AcademicsPage.types";

// Next to the breadcrumb: how much the page holds and how much still needs the school's input.
export const AcademicsBadges = (props: AcademicsBadgesProps) => {
  const { subjectCount, slotCount, unconfirmedCount } = props;

  return (
    <>
      <Tag>{ACADEMICS_PAGE_COPY.subjectCount(subjectCount)}</Tag>
      <Tag className="max-[760px]:hidden">{ACADEMICS_PAGE_COPY.slotCount(slotCount)}</Tag>
      {unconfirmedCount > 0 && <Tag color="warning">{ACADEMICS_PAGE_COPY.unconfirmedCount(unconfirmedCount)}</Tag>}
    </>
  );
};
