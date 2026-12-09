import { createElement, useCallback } from "react";
import { Button, Modal } from "antd";
import { Plus } from "lucide-react";

import { DialogDoneFooter, SortableList } from "~components";
import type { GalleryCategory } from "~services";

import { CategoryRow } from "../CategoryRow";
import { CATEGORIES_DIALOG_COPY, GALLERY_ICON_SIZE } from "../GalleryPage.constants";
import { useCategoriesDialog } from "./CategoriesDialog.hooks";
import type { CategoriesDialogProps } from "./CategoriesDialog.types";

// Create, rename, reorder and archive the photo categories. Everything autosaves into my draft.
export const CategoriesDialog = (props: CategoriesDialogProps) => {
  const { isOpen, categories, onClose } = props;
  const { onAddHandler, onReorderHandler, onArchiveHandler } = useCategoriesDialog(props);

  const getHandleLabel = useCallback((category: GalleryCategory) => CATEGORIES_DIALOG_COPY.reorder(category.name), []);
  const renderItem = useCallback(
    (category: GalleryCategory) => createElement(CategoryRow, { category, onArchive: onArchiveHandler }),
    [onArchiveHandler],
  );

  return (
    <Modal
      open={isOpen}
      destroyOnHidden
      className="gallery-dialog"
      title={CATEGORIES_DIALOG_COPY.title}
      onCancel={onClose}
      footer={<DialogDoneFooter onDone={onClose} />}
    >
      <div className="flex flex-col gap-3">
        {categories.length === 0 ? (
          <p className="m-0 text-sm text-[color:var(--color-muted)]">{CATEGORIES_DIALOG_COPY.empty}</p>
        ) : (
          <SortableList
            items={categories}
            variant="plain"
            getHandleLabel={getHandleLabel}
            renderItem={renderItem}
            onReorder={onReorderHandler}
          />
        )}
        <div>
          <Button icon={<Plus size={GALLERY_ICON_SIZE} aria-hidden="true" />} onClick={onAddHandler}>
            {CATEGORIES_DIALOG_COPY.add}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
