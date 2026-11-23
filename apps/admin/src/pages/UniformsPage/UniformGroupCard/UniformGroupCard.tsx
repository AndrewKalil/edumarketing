import { UniformOptionGrid } from "../UniformOptionGrid";
import { UNIFORMS_PAGE_COPY } from "../UniformsPage.constants";
import { useUniformGroupCard } from "./UniformGroupCard.hooks";
import { UniformGroupHeader } from "./UniformGroupHeader";
import { UniformGroupRules } from "./UniformGroupRules";
import type { UniformGroupCardProps } from "./UniformGroupCard.types";

// One grade group. Collapsed it is a single row; open it shows the option photos first, then the rules.
// Fields autosave on blur; archiving asks first.
export const UniformGroupCard = (props: UniformGroupCardProps) => {
  const { group, options, isOpen, onSelectOption, onDeleteOption } = props;
  const { id } = group;
  const { issues, onToggleHandler, onArchiveHandler, onAddOptionHandler, onReorderOptionsHandler } =
    useUniformGroupCard(props);
  const title = group.label || UNIFORMS_PAGE_COPY.untitledGroup;
  const bodyId = `uniform-group-${id}-body`;

  return (
    <article
      aria-label={title}
      className="min-w-0 rounded-lg border border-solid border-[color:var(--color-line)] bg-[color:var(--color-white)]"
    >
      <UniformGroupHeader
        group={group}
        optionCount={options.length}
        issues={issues}
        isOpen={isOpen}
        bodyId={bodyId}
        onToggle={onToggleHandler}
        onArchive={onArchiveHandler}
      />
      {isOpen && (
        <div id={bodyId} className="flex min-w-0 flex-col gap-6 p-5">
          <UniformOptionGrid
            groupLabel={title}
            options={options}
            onAdd={onAddOptionHandler}
            onReorder={onReorderOptionsHandler}
            onSelect={onSelectOption}
            onDelete={onDeleteOption}
          />
          <UniformGroupRules group={group} />
        </div>
      )}
    </article>
  );
};
