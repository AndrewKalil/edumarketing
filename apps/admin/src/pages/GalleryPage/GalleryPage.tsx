import { createElement, useMemo } from "react";
import { useDisclosure } from "@kalortech/shared-logic";
import { Button, Tag } from "antd";
import { Tags } from "lucide-react";

import { AddButton, BoardPage, PageLoader } from "~components";
import { useSetPageTitle, useSetTitleBadge } from "~hooks";

import { BulkUploadProgress } from "./BulkUploadProgress";
import { CategoriesDialog } from "./CategoriesDialog";
import { GalleryDropzone } from "./GalleryDropzone";
import { GalleryEmptyState } from "./GalleryEmptyState";
import { GalleryFilters } from "./GalleryFilters";
import { GALLERY_ACCEPT_ATTRIBUTE, GALLERY_ICON_SIZE, GALLERY_PAGE_COPY } from "./GalleryPage.constants";
import { HomePinsStrip } from "./HomePinsStrip";
import { useGalleryFilePicker, useGalleryPage } from "./hooks";
import { PhotoDialog } from "./PhotoDialog";
import { PhotoGrid } from "./PhotoGrid";

// Every photo of the school: bulk upload, categories, the five pinned to the home mosaic. Everything autosaves into
// my draft; the topbar's plus opens the file picker.
export const GalleryPage = () => {
  useSetPageTitle(GALLERY_PAGE_COPY.title);
  const {
    isLoading,
    entries,
    visibleEntries,
    pinnedEntries,
    categories,
    newCategoryIds,
    years,
    currentYearId,
    editEntry,
    isPinLimitReached,
    needsDescriptionCount,
    params,
    bulkUpload,
    onTogglePinHandler,
    onReorderPinsHandler,
    onArchivePhotoHandler,
  } = useGalleryPage();
  const { isOpen: isCategoriesOpen, onOpenHandler: onOpenCategoriesHandler, onCloseHandler: onCloseCategoriesHandler } =
    useDisclosure();
  const { inputRef, onOpenPickerHandler, onInputChangeHandler, onDragOverHandler, onDropHandler } = useGalleryFilePicker(
    bulkUpload.onFilesHandler,
  );

  const titleBadge = useMemo(() => createElement(Tag, null, GALLERY_PAGE_COPY.photoCount(entries.length)), [entries.length]);
  useSetTitleBadge(titleBadge);

  if (isLoading) return <PageLoader label={GALLERY_PAGE_COPY.loading} />;

  return (
    <BoardPage
      description={GALLERY_PAGE_COPY.description}
      actions={<AddButton label={GALLERY_PAGE_COPY.addPhotos} onClick={onOpenPickerHandler} />}
    >
    <div
      className="flex flex-col gap-6 rounded-[var(--radius-sheet)] bg-[color:var(--color-white)] p-4 md:p-6"
      onDragOver={onDragOverHandler}
      onDrop={onDropHandler}
    >
      <input
        ref={inputRef}
        type="file"
        multiple
        accept={GALLERY_ACCEPT_ATTRIBUTE}
        className="hidden"
        tabIndex={-1}
        aria-hidden="true"
        onChange={onInputChangeHandler}
      />
      <div className="flex justify-end">
        <Button icon={<Tags size={GALLERY_ICON_SIZE} aria-hidden="true" />} onClick={onOpenCategoriesHandler}>
          {GALLERY_PAGE_COPY.categories}
        </Button>
      </div>
      <GalleryDropzone onOpenPicker={onOpenPickerHandler} />
      <BulkUploadProgress items={bulkUpload.items} onRetry={bulkUpload.onRetryHandler} onClear={bulkUpload.onClearHandler} />
      {entries.length === 0 ? (
        <GalleryEmptyState />
      ) : (
        <>
          <HomePinsStrip
            entries={pinnedEntries}
            onReorder={onReorderPinsHandler}
            onOpen={params.openPhoto}
            onUnpin={onTogglePinHandler}
          />
          <GalleryFilters
            categories={categories}
            years={years}
            currentYearId={currentYearId}
            categoryId={params.categoryId}
            year={params.year}
            needsDescription={params.needsDescription}
            needsDescriptionCount={needsDescriptionCount}
            onCategoryChange={params.setCategory}
            onYearChange={params.setYear}
            onToggleNeedsDescription={params.toggleNeedsDescription}
          />
          <PhotoGrid
            entries={visibleEntries}
            isPinLimitReached={isPinLimitReached}
            onOpen={params.openPhoto}
            onTogglePin={onTogglePinHandler}
            onArchive={onArchivePhotoHandler}
          />
        </>
      )}
      <PhotoDialog entry={editEntry} categories={categories} years={years} onClose={params.closePhoto} />
      <CategoriesDialog
        isOpen={isCategoriesOpen}
        categories={categories}
        newCategoryIds={newCategoryIds}
        onClose={onCloseCategoriesHandler}
      />
    </div>
    </BoardPage>
  );
};
