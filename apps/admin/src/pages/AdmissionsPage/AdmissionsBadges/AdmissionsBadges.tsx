import { Tag } from "antd";

import { ADMISSIONS_PAGE_COPY } from "../AdmissionsPage.constants";
import type { AdmissionsBadgesProps } from "../AdmissionsPage.types";

// Next to the breadcrumb: how many items the page holds and how many still need the school's input.
export const AdmissionsBadges = (props: AdmissionsBadgesProps) => {
  const { itemCount, unconfirmedCount } = props;

  return (
    <>
      <Tag>{ADMISSIONS_PAGE_COPY.itemCount(itemCount)}</Tag>
      {unconfirmedCount > 0 && <Tag color="warning">{ADMISSIONS_PAGE_COPY.unconfirmedCount(unconfirmedCount)}</Tag>}
    </>
  );
};
