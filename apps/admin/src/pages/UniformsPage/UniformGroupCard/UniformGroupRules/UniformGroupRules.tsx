import { MarkdownField, RichRulesField, hasUnsupportedMarkdown } from "~components";
import { UNIFORM_GROUPS_TABLE, UniformGroupField } from "~services";

import { UNIFORM_GROUP_CARD_COPY, UNIFORM_RULES_ROWS } from "../../UniformsPage.constants";
import type { UniformGroupRulesProps } from "./UniformGroupRules.types";

// The rules of a group, shown beside the photos on the website. Edited as formatted text; text that uses formatting
// the simple editor cannot hold (headings, tables, images, code) keeps the full Markdown editor so nothing is lost.
export const UniformGroupRules = (props: UniformGroupRulesProps) => {
  const { group } = props;
  const { id, rulesMd } = group;
  const isLegacy = hasUnsupportedMarkdown(rulesMd);

  return (
    <div className="flex min-w-0 max-w-[70ch] flex-col gap-2">
      {isLegacy ? (
        <MarkdownField
          label={UNIFORM_GROUP_CARD_COPY.rulesLabel}
          tableName={UNIFORM_GROUPS_TABLE}
          rowId={id}
          field={UniformGroupField.RulesMd}
          effectiveValue={rulesMd}
          rows={UNIFORM_RULES_ROWS}
        />
      ) : (
        <RichRulesField
          label={UNIFORM_GROUP_CARD_COPY.rulesLabel}
          tableName={UNIFORM_GROUPS_TABLE}
          rowId={id}
          field={UniformGroupField.RulesMd}
          effectiveValue={rulesMd}
        />
      )}
      <p className="m-0 text-xs text-[color:var(--color-muted)]">
        {isLegacy ? UNIFORM_GROUP_CARD_COPY.rulesLegacyNote : UNIFORM_GROUP_CARD_COPY.rulesHint}
      </p>
    </div>
  );
};
