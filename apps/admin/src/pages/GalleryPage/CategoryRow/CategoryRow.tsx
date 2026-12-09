import { useCallback } from "react";
import { Input } from "@kalortech/shared-components";
import { Button, Tooltip } from "antd";
import { Archive } from "lucide-react";

import { AutosaveMode, useAutosaveField, useIsReadOnly } from "~hooks";
import { GALLERY_CATEGORIES_TABLE, GalleryCategoryField } from "~services";

import { CATEGORIES_DIALOG_COPY, GALLERY_ICON_SIZE } from "../GalleryPage.constants";
import type { CategoryRowProps } from "./CategoryRow.types";

// One category: its name renames on blur, and the icon archives it.
export const CategoryRow = (props: CategoryRowProps) => {
  const { category, onArchive } = props;
  const isReadOnly = useIsReadOnly();
  const { value, error, onChange, onBlur } = useAutosaveField<string>({
    tableName: GALLERY_CATEGORIES_TABLE,
    rowId: category.id,
    field: GalleryCategoryField.Name,
    effectiveValue: category.name,
    mode: AutosaveMode.Blur,
  });
  const inputId = `${GalleryCategoryField.Name}-${category.id}`;

  const onArchiveHandler = useCallback(() => onArchive(category.id), [onArchive, category.id]);

  return (
    <div className="flex items-center gap-2">
      <div className="min-w-0 flex-1">
        <Input
          id={inputId}
          name={inputId}
          aria-label={CATEGORIES_DIALOG_COPY.rename(category.name)}
          value={value}
          error={error}
          isReadOnly={isReadOnly}
          placeholder={CATEGORIES_DIALOG_COPY.placeholder}
          onChange={onChange}
          onBlur={onBlur}
        />
      </div>
      <Tooltip title={CATEGORIES_DIALOG_COPY.archive}>
        <Button
          type="text"
          aria-label={`${CATEGORIES_DIALOG_COPY.archive}: ${category.name}`}
          icon={<Archive size={GALLERY_ICON_SIZE} aria-hidden="true" />}
          onClick={onArchiveHandler}
        />
      </Tooltip>
    </div>
  );
};
