import { PageHeader } from "../PageHeader";
import type { ListPageProps } from "./ListPage.types";

// Header (title, count, primary action) → filter bar → list → pagination (design §7.2).
export const ListPage = (props: ListPageProps) => {
  const { title, count, primaryAction, filters, pagination, children } = props;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={title} count={count} actions={primaryAction} />
      {filters ? <div className="flex flex-wrap items-center gap-3">{filters}</div> : null}
      <div>{children}</div>
      {pagination ? <div className="flex justify-end">{pagination}</div> : null}
    </div>
  );
};
