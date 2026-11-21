import { PopConfirmButton } from "@kalortech/shared-components";
import { Archive } from "lucide-react";

import { MarkdownField, TextField } from "~components";
import { UNIFORM_GROUPS_TABLE, UniformGroupField } from "~services";

import { UniformOptionGrid } from "../UniformOptionGrid";
import {
  UNIFORM_GROUP_CARD_COPY,
  UNIFORM_RULES_ROWS,
  UNIFORM_SMALL_ICON_SIZE,
  UNIFORMS_PAGE_COPY,
} from "../UniformsPage.constants";
import { getUniformInputId } from "../UniformsPage.utils";
import { useUniformGroupCard } from "./UniformGroupCard.hooks";
import type { UniformGroupCardProps } from "./UniformGroupCard.types";

// One grade group, laid out like the website: name and rules on the left, the option photos on the right.
// Fields autosave on blur; archiving asks first.
export const UniformGroupCard = (props: UniformGroupCardProps) => {
  const { group, options, onSelectOption, onDeleteOption } = props;
  const { id, label, rulesMd } = group;
  const { onArchiveHandler, onAddOptionHandler, onReorderOptionsHandler } = useUniformGroupCard(props);
  const title = label || UNIFORMS_PAGE_COPY.untitledGroup;

  return (
    <article
      aria-label={title}
      className="min-w-0 rounded-lg border border-solid border-[color:var(--color-line)] bg-[color:var(--color-white)]"
    >
      <header className="flex items-center gap-3 border-b border-solid border-[color:var(--color-line)] px-5 py-3">
        <h2 className="m-0 truncate text-sm font-semibold text-[color:var(--color-primary)]">{title}</h2>
        <span className="ml-auto shrink-0 text-sm text-[color:var(--color-muted)]">
          {UNIFORM_GROUP_CARD_COPY.optionCount(options.length)}
        </span>
        <PopConfirmButton
          Icon={Archive}
          size={UNIFORM_SMALL_ICON_SIZE}
          type="text"
          tooltip={UNIFORM_GROUP_CARD_COPY.archive}
          title={UNIFORM_GROUP_CARD_COPY.archiveConfirm}
          okText={UNIFORM_GROUP_CARD_COPY.archiveOk}
          cancelText={UNIFORM_GROUP_CARD_COPY.cancel}
          showPopConfirm
          onConfirm={onArchiveHandler}
        />
      </header>
      <div className="grid grid-cols-1 gap-5 p-5 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-8">
        <div className="flex min-w-0 flex-col gap-5">
          <TextField
            label={UNIFORM_GROUP_CARD_COPY.labelLabel}
            tableName={UNIFORM_GROUPS_TABLE}
            rowId={id}
            field={UniformGroupField.Label}
            inputId={getUniformInputId(id, UniformGroupField.Label)}
            effectiveValue={label}
            isRequired
          />
          <MarkdownField
            label={UNIFORM_GROUP_CARD_COPY.rulesLabel}
            tableName={UNIFORM_GROUPS_TABLE}
            rowId={id}
            field={UniformGroupField.RulesMd}
            effectiveValue={rulesMd}
            rows={UNIFORM_RULES_ROWS}
          />
          <p className="m-0 -mt-3 text-xs text-[color:var(--color-muted)]">{UNIFORM_GROUP_CARD_COPY.rulesHint}</p>
        </div>
        <UniformOptionGrid
          groupLabel={title}
          options={options}
          onAdd={onAddOptionHandler}
          onReorder={onReorderOptionsHandler}
          onSelect={onSelectOption}
          onDelete={onDeleteOption}
        />
      </div>
    </article>
  );
};
