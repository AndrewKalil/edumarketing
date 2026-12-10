import { EmptyNote, PageHead, Section } from "~components";
import { ACHIEVEMENTS_COPY } from "~constants/copy/achievements";

import { useAchievementsPage } from "./AchievementsPage.hooks";
import { HighlightsSection } from "./HighlightsSection";
import { LedgerSection } from "./LedgerSection";

export const AchievementsPage = () => {
  const { highlights, isEmpty, groups, filter, onFilterHandler } = useAchievementsPage();

  return (
    <>
      <PageHead current={ACHIEVEMENTS_COPY.title} lede={ACHIEVEMENTS_COPY.lede} title={ACHIEVEMENTS_COPY.title} />
      {isEmpty ? (
        <Section isAfterHead>
          <EmptyNote text={ACHIEVEMENTS_COPY.emptyText} title={ACHIEVEMENTS_COPY.emptyTitle} />
        </Section>
      ) : (
        <>
          {highlights.length > 0 && <HighlightsSection highlights={highlights} />}
          <LedgerSection filter={filter} groups={groups} onFilter={onFilterHandler} />
        </>
      )}
    </>
  );
};
