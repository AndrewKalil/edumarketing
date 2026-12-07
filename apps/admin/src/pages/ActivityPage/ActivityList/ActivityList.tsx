import { ActivityItem } from "../ActivityItem";
import type { ActivityListProps } from "./ActivityList.types";

export const ActivityList = (props: ActivityListProps) => {
  const { entries, actorNames, titles, timezone } = props;
  const now = new Date();

  return (
    <ul className="m-0 flex list-none flex-col p-0">
      {entries.map((entry) => (
        <ActivityItem key={entry.id} entry={entry} actorNames={actorNames} titles={titles} now={now} timezone={timezone} />
      ))}
    </ul>
  );
};
