import { PageHeader } from "../PageHeader";
import type { EditPageProps } from "./EditPage.types";

// Header (title, status badge, visibility sentence) → cards. No Save buttons: autosave owns persistence.
export const EditPage = (props: EditPageProps) => {
  const { title, statusBadge, visibilityText, actions, children } = props;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={title} badge={statusBadge} description={visibilityText} actions={actions} />
      <div className="flex flex-col gap-4">{children}</div>
    </div>
  );
};
