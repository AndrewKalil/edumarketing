import { Button, Empty, Result, Spin, Tooltip } from "antd";
import { Plus } from "lucide-react";

import { ListPage } from "~components";

import { SCHOOLS_PAGE_COPY } from "./SchoolsPage.constants";
import { useSchoolsPage } from "./SchoolsPage.hooks";
import { SchoolsTable } from "./SchoolsTable";

const ICON_SIZE = 15;

// Every school on the platform. Platform writes apply at once; they are not drafts.
export const SchoolsPage = () => {
  const { schools, isLoading, isError, onCreateHandler } = useSchoolsPage();

  if (isLoading) return <Spin aria-label={SCHOOLS_PAGE_COPY.loading} />;

  return (
    <ListPage
      count={schools.length}
      primaryAction={
        <Tooltip title={SCHOOLS_PAGE_COPY.create} placement="bottomRight">
          <Button
            type="primary"
            icon={<Plus size={ICON_SIZE} />}
            aria-label={SCHOOLS_PAGE_COPY.create}
            onClick={onCreateHandler}
          />
        </Tooltip>
      }
    >
      {isError ? <Result status="error" title={SCHOOLS_PAGE_COPY.loadFailed} /> : null}
      {schools.length > 0 ? <SchoolsTable schools={schools} /> : null}
      {!isError && schools.length === 0 ? (
        <Empty description={`${SCHOOLS_PAGE_COPY.emptyTitle}. ${SCHOOLS_PAGE_COPY.emptyBody}`} />
      ) : null}
    </ListPage>
  );
};
