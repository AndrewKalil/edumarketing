import { Tag } from "antd";

import { ABOUT_PAGE_COPY } from "../AboutPage.constants";
import type { AboutTabLabelProps } from "./AboutTabLabel.types";

// A tab name, plus how many items in its list still need the school's input.
export const AboutTabLabel = (props: AboutTabLabelProps) => {
  const { label, unconfirmedCount } = props;

  return (
    <span className="flex items-center gap-2">
      {label}
      {unconfirmedCount > 0 && (
        <Tag color="warning" className="m-0" aria-label={ABOUT_PAGE_COPY.unconfirmedCount(unconfirmedCount)}>
          {unconfirmedCount}
        </Tag>
      )}
    </span>
  );
};
