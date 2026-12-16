import { Empty } from "antd";

import { SearchBar } from "~components";
import { useSetPageTitle } from "~hooks";

import { HELP_PAGE_COPY } from "./HelpPage.constants";
import { useHelpPage } from "./HelpPage.hooks";
import styles from "./HelpPage.module.scss";
import { HelpTopicGroup } from "./HelpTopicGroup";
import { YourAccessCard } from "./YourAccessCard";

export const HelpPage = () => {
  useSetPageTitle(HELP_PAGE_COPY.title);
  const { query, groups, onQueryChangeHandler } = useHelpPage();

  return (
    <div className={styles.page}>
      <YourAccessCard />
      <SearchBar value={query} placeholder={HELP_PAGE_COPY.searchPlaceholder} onChange={onQueryChangeHandler} />
      {groups.length === 0 ? (
        <Empty description={HELP_PAGE_COPY.noMatches(query)} />
      ) : (
        <div className={styles.sheet}>
          {groups.map((group) => (
            <HelpTopicGroup key={group.topic} group={group} />
          ))}
        </div>
      )}
    </div>
  );
};
