import { useTeamIssueChips } from "./TeamIssueChips.hooks";
import type { TeamIssueChipsProps } from "./TeamIssueChips.types";

// One warning chip per problem. A chip opens the team's modal on the field that fixes it.
export const TeamIssueChips = (props: TeamIssueChipsProps) => {
  const { issues } = props;
  const { onChipClickHandler } = useTeamIssueChips(props);

  return (
    <>
      {issues.map((issue) => (
        <button
          key={issue.kind}
          type="button"
          data-focus={issue.focus}
          className="cursor-pointer rounded-full border border-solid border-[color:var(--color-warning-border)] bg-[color:var(--color-warning-bg)] px-2.5 py-0.5 text-xs font-medium text-[color:var(--color-warning)]"
          onClick={onChipClickHandler}
        >
          {issue.label}
        </button>
      ))}
    </>
  );
};
