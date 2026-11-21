import { Button, Empty, Spin, Tooltip } from "antd";
import { Plus } from "lucide-react";

import { DocumentSetupDialog, DocumentUploadDialog, DocumentUploadPanel, ListPage, StorageMeter } from "~components";
import { useSetPageTitle } from "~hooks";
import { DOCUMENT_TYPE_LABELS } from "~services";

import { DocumentCardGroup } from "./DocumentCardGroup";
import { DocumentsFilters } from "./DocumentsFilters";
import { DOCUMENTS_PAGE_COPY } from "./DocumentsPage.constants";
import { useDocumentsPage } from "./DocumentsPage.hooks";

const ICON_SIZE = 15;

// The school's PDF library: filters, a compact storage meter (school admins), then documents as cards grouped by type.
// Upload and edit happen in modals opened from here; nothing navigates away.
export const DocumentsPage = () => {
  useSetPageTitle(DOCUMENTS_PAGE_COPY.title);
  const {
    isLoading,
    groups,
    count,
    totalCount,
    schoolYears,
    yearLabels,
    usedByCounts,
    storage,
    segments,
    isSchoolAdmin,
    canUpload,
    isUploadOpen,
    currentYearId,
    typeFilter,
    yearFilter,
    search,
    sort,
    showArchived,
    collapsedTypes,
    onSearchChangeHandler,
    onTypeChangeHandler,
    onYearChangeHandler,
    onSortChangeHandler,
    onShowArchivedChangeHandler,
    onToggleGroupHandler,
    onSegmentSelectHandler,
    onUploadOpenHandler,
    onUploadCloseHandler,
    onDroppedHandler,
    uploads,
    onRetryUploadHandler,
    onOpenDocumentHandler,
  } = useDocumentsPage();

  if (isLoading) return <Spin aria-label={DOCUMENTS_PAGE_COPY.loading} />;

  return (
    <ListPage
      title={DOCUMENTS_PAGE_COPY.title}
      count={count}
      primaryAction={
        canUpload ? (
          <Tooltip title={DOCUMENTS_PAGE_COPY.create} placement="bottomRight">
            <Button
              type="primary"
              icon={<Plus size={ICON_SIZE} />}
              onClick={onUploadOpenHandler}
              aria-label={DOCUMENTS_PAGE_COPY.create}
            />
          </Tooltip>
        ) : null
      }
      filters={
        <DocumentsFilters
          search={search}
          typeFilter={typeFilter}
          yearFilter={yearFilter}
          sort={sort}
          showArchived={showArchived}
          schoolYears={schoolYears}
          onSearchChange={onSearchChangeHandler}
          onTypeChange={onTypeChangeHandler}
          onYearChange={onYearChangeHandler}
          onSortChange={onSortChangeHandler}
          onShowArchivedChange={onShowArchivedChangeHandler}
        />
      }
    >
      <div className="flex flex-col gap-5">
        {isSchoolAdmin && storage !== null && (
          <StorageMeter
            bytesUsed={storage.bytesUsed}
            bytesLimit={storage.bytesLimit}
            segments={segments}
            activeType={typeFilter}
            onSegmentSelect={onSegmentSelectHandler}
          />
        )}
        {totalCount === 0 && canUpload && <DocumentUploadPanel defaultYearId={currentYearId} onDropped={onDroppedHandler} />}
        {totalCount === 0 && !canUpload && <Empty description={DOCUMENTS_PAGE_COPY.emptyNone} />}
        {totalCount > 0 && count === 0 && <Empty description={DOCUMENTS_PAGE_COPY.emptyFiltered} />}
        {groups.map((group) => (
          <DocumentCardGroup
            key={group.type}
            type={group.type}
            label={DOCUMENT_TYPE_LABELS[group.type]}
            entries={group.entries}
            isCollapsed={collapsedTypes.includes(group.type)}
            yearLabels={yearLabels}
            usedByCounts={usedByCounts}
            uploads={uploads}
            onToggle={onToggleGroupHandler}
            onOpen={onOpenDocumentHandler}
            onDuplicated={onOpenDocumentHandler}
          />
        ))}
      </div>
      <DocumentUploadDialog
        isOpen={isUploadOpen}
        defaultYearId={currentYearId}
        onClose={onUploadCloseHandler}
        onDropped={onDroppedHandler}
      />
      <DocumentSetupDialog uploads={uploads} onRetryUpload={onRetryUploadHandler} />
    </ListPage>
  );
};
