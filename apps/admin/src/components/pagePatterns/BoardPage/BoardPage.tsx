import { useSetTopBarActions } from "~hooks";

import type { BoardPageProps } from "./BoardPage.types";

// Header → editable structured layout (design §7.2).
// Title in breadcrumb. Actions → topbar slot.
export const BoardPage = (props: BoardPageProps) => {
  const { description, actions, children } = props;

  useSetTopBarActions(actions ?? null);

  return (
    <div className="flex flex-col gap-6">
      {description ? <p className="m-0 text-sm text-[color:var(--color-muted)]">{description}</p> : null}
      <div>{children}</div>
    </div>
  );
};
