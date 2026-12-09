import { useCallback } from "react";

import { useAutosaveList, useAutosaveRow } from "~hooks";
import { GALLERY_CATEGORIES_TABLE } from "~services";
import type { GalleryCategory } from "~services";

import type { CategoriesDialogProps } from "./CategoriesDialog.types";

export const useCategoriesDialog = (props: Pick<CategoriesDialogProps, "categories" | "newCategoryIds">) => {
  const { categories, newCategoryIds } = props;
  const { createRow, archiveRow, deleteRow } = useAutosaveRow();
  const { reorder } = useAutosaveList();

  const onAddHandler = useCallback(
    () => createRow({ tableName: GALLERY_CATEGORIES_TABLE, initialValues: { name: "", sortOrder: categories.length } }),
    [createRow, categories.length],
  );

  const onReorderHandler = useCallback(
    (ordered: GalleryCategory[]) =>
      reorder({
        tableName: GALLERY_CATEGORIES_TABLE,
        orderedIds: ordered.map((category) => category.id),
        currentRows: categories.map((category) => ({ id: category.id, sortOrder: category.sortOrder })),
      }),
    [reorder, categories],
  );

  // A category made in this draft is deleted; a live one is archived.
  const onArchiveHandler = useCallback(
    (categoryId: string) => {
      const target = { tableName: GALLERY_CATEGORIES_TABLE, rowId: categoryId };
      if (newCategoryIds.has(categoryId)) deleteRow(target);
      else archiveRow(target);
    },
    [newCategoryIds, deleteRow, archiveRow],
  );

  return { onAddHandler, onReorderHandler, onArchiveHandler };
};
