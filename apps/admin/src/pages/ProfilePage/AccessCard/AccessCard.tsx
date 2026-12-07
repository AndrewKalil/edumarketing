import { Tag } from "antd";

import { CardSection } from "~components";

import { ACCESS_CARD_COPY } from "./AccessCard.constants";
import { useAccessCard } from "./AccessCard.hooks";

// Read only: access is changed by a school admin in Users.
export const AccessCard = () => {
  const { roleLabel, sectionLabels, isAllSections } = useAccessCard();

  return (
    <CardSection title={ACCESS_CARD_COPY.title} description={ACCESS_CARD_COPY.description}>
      <div className="flex flex-col gap-1">
        <span className="text-sm font-medium text-[color:var(--color-ink)]">{ACCESS_CARD_COPY.role}</span>
        <div>
          <Tag>{roleLabel}</Tag>
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-sm font-medium text-[color:var(--color-ink)]">{ACCESS_CARD_COPY.sections}</span>
        <div className="flex flex-wrap gap-1">
          {isAllSections && <Tag>{ACCESS_CARD_COPY.allSections}</Tag>}
          {!isAllSections && sectionLabels.length === 0 && <Tag>{ACCESS_CARD_COPY.noSections}</Tag>}
          {!isAllSections && sectionLabels.map((label) => <Tag key={label}>{label}</Tag>)}
        </div>
      </div>
    </CardSection>
  );
};
