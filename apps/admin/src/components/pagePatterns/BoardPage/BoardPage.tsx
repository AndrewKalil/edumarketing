import { PageHeader } from "../PageHeader";
import type { BoardPageProps } from "./BoardPage.types";

// Header → editable structured layout (design §7.2).
export const BoardPage = (props: BoardPageProps) => {
  const { title, description, actions, children } = props;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={title} description={description} actions={actions} />
      <div>{children}</div>
    </div>
  );
};
