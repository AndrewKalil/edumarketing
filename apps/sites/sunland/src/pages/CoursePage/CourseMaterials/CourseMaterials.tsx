import cn from "classnames";

import { DownloadLink } from "~components";
import { COURSE_PAGE_COPY } from "~constants/copy/academics";
import ui from "~styles/ui.module.scss";

import { PANEL_ID, TAB_ID_PREFIX } from "./CourseMaterials.constants";
import { useMaterialTabs } from "./CourseMaterials.hooks";
import styles from "./CourseMaterials.module.scss";
import type { CourseMaterialsProps } from "./CourseMaterials.types";

// One tab per grade. When every grade shares the same books and curriculum, one list without tabs.
export const CourseMaterials = (props: CourseMaterialsProps) => {
  const { tabs, isShared } = props;
  const { selectedIndex, tabListRef, onTabClickHandler, onTabKeyDownHandler } = useMaterialTabs(tabs);
  const selected = tabs[selectedIndex];
  const hasTabs = !isShared && tabs.length > 1;

  if (!selected) return null;

  return (
    <div>
      <h2 className={ui.h2}>{COURSE_PAGE_COPY.materials}</h2>
      {hasTabs && (
        <div
          aria-label={COURSE_PAGE_COPY.gradeTabs}
          className={styles.tabs}
          onKeyDown={onTabKeyDownHandler}
          ref={tabListRef}
          role="tablist"
        >
          {tabs.map(({ grade }, index) => (
            <button
              aria-controls={PANEL_ID}
              aria-selected={index === selectedIndex}
              className={cn(styles.tab, index === selectedIndex && styles.selected)}
              id={`${TAB_ID_PREFIX}${grade.id}`}
              key={grade.id}
              onClick={onTabClickHandler}
              role="tab"
              tabIndex={index === selectedIndex ? 0 : -1}
              type="button"
              value={grade.id}
            >
              {grade.title}
            </button>
          ))}
        </div>
      )}
      <div
        aria-labelledby={hasTabs ? `${TAB_ID_PREFIX}${selected.grade.id}` : undefined}
        className={styles.panel}
        id={PANEL_ID}
        role={hasTabs ? "tabpanel" : undefined}
      >
        {selected.curriculum && (
          <p className={styles.curriculum}>
            <DownloadLink href={selected.curriculum.href} label={selected.curriculum.label} />
          </p>
        )}
        {selected.books.length > 0 ? (
          <ul className={ui.rows}>
            {selected.books.map((book, index) => (
              // eslint-disable-next-line react/no-array-index-key -- the same title can be listed twice
              <li key={`${index}-${book}`}>{book}</li>
            ))}
          </ul>
        ) : (
          <p className={ui.muted}>
            {hasTabs ? COURSE_PAGE_COPY.noBooksFor(selected.grade.title) : COURSE_PAGE_COPY.noBooks}
          </p>
        )}
      </div>
    </div>
  );
};
