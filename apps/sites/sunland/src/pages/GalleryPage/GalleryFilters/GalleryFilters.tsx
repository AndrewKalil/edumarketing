import { GALLERY_COPY } from "~constants/copy/gallery";

import { GalleryFilterChip } from "./GalleryFilterChip";
import styles from "./GalleryFilters.module.scss";
import type { GalleryFiltersProps } from "./GalleryFilters.types";

export const GalleryFilters = (props: GalleryFiltersProps) => {
  const { categories, activeCategoryId, onSelect } = props;

  return (
    <nav aria-label={GALLERY_COPY.filtersLabel}>
      <ul className={styles.list}>
        <GalleryFilterChip categoryId={null} isActive={activeCategoryId === null} label={GALLERY_COPY.all} onSelect={onSelect} />
        {categories.map((category) => (
          <GalleryFilterChip
            categoryId={category.id}
            isActive={activeCategoryId === category.id}
            key={category.id}
            label={category.name}
            onSelect={onSelect}
          />
        ))}
      </ul>
    </nav>
  );
};
