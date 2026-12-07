import { SECTION_KEYS } from "@edumarketing/domain";

import { SECTION_LABELS } from "~services";

import { SectionCheckbox } from "./SectionCheckbox";
import { useSectionsGrid } from "./SectionsGrid.hooks";
import type { SectionsGridProps } from "./SectionsGrid.types";

// Which sections a section editor may edit.
export const SectionsGrid = (props: SectionsGridProps) => {
  const { value, error } = props;
  const { onToggleHandler } = useSectionsGrid(props);

  return (
    <div className="flex flex-col gap-2">
      <div className="grid grid-cols-2 gap-x-4 gap-y-2" role="group" aria-label="Sections">
        {SECTION_KEYS.map((section) => (
          <SectionCheckbox
            key={section}
            section={section}
            label={SECTION_LABELS[section]}
            isChecked={value.includes(section)}
            onToggle={onToggleHandler}
          />
        ))}
      </div>
      {error ? <p className="m-0 text-sm text-[color:var(--color-danger)]">{error}</p> : null}
    </div>
  );
};
