import { useMemo } from "react";
import { Button } from "antd";

import { FilterChip } from "~components";

import { GALLERY_PAGE_COPY, GalleryYearFilter } from "../GalleryPage.constants";
import type { GalleryFiltersProps } from "./GalleryFilters.types";

// Category and year chips, plus a "Needs a description" chip while some photos still lack one.
export const GalleryFilters = (props: GalleryFiltersProps) => {
  const {
    categories,
    years,
    currentYearId,
    categoryId,
    year,
    needsDescription,
    needsDescriptionCount,
    onCategoryChange,
    onYearChange,
    onToggleNeedsDescription,
  } = props;

  const categoryOptions = useMemo(
    () => categories.map((category) => ({ value: category.id, label: category.name })),
    [categories],
  );
  const yearOptions = useMemo(
    () => [
      { value: GalleryYearFilter.Evergreen, label: GALLERY_PAGE_COPY.evergreenYears },
      ...years.filter((schoolYear) => schoolYear.id !== currentYearId).map((schoolYear) => ({ value: schoolYear.id, label: schoolYear.label })),
    ],
    [years, currentYearId],
  );

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible">
      {categories.length > 0 && (
        <FilterChip
          label={GALLERY_PAGE_COPY.categoryFilter}
          allLabel={GALLERY_PAGE_COPY.allCategories}
          options={categoryOptions}
          value={categoryId}
          onChange={onCategoryChange}
        />
      )}
      <FilterChip
        label={GALLERY_PAGE_COPY.yearFilter}
        allLabel={GALLERY_PAGE_COPY.allYears}
        options={yearOptions}
        value={year}
        onChange={onYearChange}
      />
      {(needsDescriptionCount > 0 || needsDescription) && (
        <Button
          aria-pressed={needsDescription}
          className="!h-8 !shrink-0 !rounded-lg !px-3 !text-sm"
          type={needsDescription ? "primary" : "default"}
          onClick={onToggleNeedsDescription}
        >
          {GALLERY_PAGE_COPY.needsDescription} ({needsDescriptionCount})
        </Button>
      )}
    </div>
  );
};
