import { Tag } from "antd";

import { ABOUT_PAGE_COPY } from "../AboutPage.constants";
import type { AboutBadgesProps } from "../AboutPage.types";

// Next to the breadcrumb: how many items the page holds and how many still need the school's input.
export const AboutBadges = (props: AboutBadgesProps) => {
  const { itemCount, unconfirmedCount } = props;

  return (
    <>
      <Tag>{ABOUT_PAGE_COPY.itemCount(itemCount)}</Tag>
      {unconfirmedCount > 0 && <Tag color="warning">{ABOUT_PAGE_COPY.unconfirmedCount(unconfirmedCount)}</Tag>}
    </>
  );
};
