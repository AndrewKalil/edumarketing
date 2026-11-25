import { COACH_PICKER_COPY, TEAM_DIALOG_COPY } from "../TeamDialog.constants";
import { TeamPhotoField } from "../TeamPhotoField";
import type { TeamWebsitePreviewProps } from "./TeamWebsitePreview.types";

// A live render of the public team box. Its photo is the upload control; the text changes as the fields change.
export const TeamWebsitePreview = (props: TeamWebsitePreviewProps) => {
  const { team } = props;

  return (
    <figure
      aria-label={TEAM_DIALOG_COPY.previewLabel}
      className="m-0 flex w-full flex-col gap-3 rounded-lg border border-solid border-[color:var(--color-line)] bg-[color:var(--color-white)] p-3"
    >
      <figcaption className="text-sm font-semibold text-[color:var(--color-primary)]">{TEAM_DIALOG_COPY.previewTitle}</figcaption>
      <TeamPhotoField team={team} />
      <div className="flex flex-col">
        <span className="text-base font-semibold text-[color:var(--color-ink)]">
          {team.name.trim() || TEAM_DIALOG_COPY.previewEmptyName}
        </span>
        {team.groupsText && <span className="text-sm text-[color:var(--color-muted)]">{team.groupsText}</span>}
        {team.coachDisplayName && (
          <span className="text-sm text-[color:var(--color-muted)]">{COACH_PICKER_COPY.coachLine(team.coachDisplayName)}</span>
        )}
      </div>
    </figure>
  );
};
