import { useCallback, useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import Markdown from "react-markdown";

import { RICH_RULES_ALLOWED_ELEMENTS, RICH_RULES_COPY, RICH_RULES_ICON_SIZE } from "../RichRulesField.constants";
import type { RulesPreviewProps } from "./RulesPreview.types";

// The rules as the website draws them: the same elements, nothing else. Closed until asked for.
export const RulesPreview = (props: RulesPreviewProps) => {
  const { markdown } = props;
  const [isOpen, setIsOpen] = useState(false);
  const ToggleIcon = isOpen ? ChevronDown : ChevronRight;

  const onToggleHandler = useCallback(() => setIsOpen((current) => !current), []);

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        aria-expanded={isOpen}
        className="flex w-fit cursor-pointer items-center gap-1 border-0 bg-transparent p-0 text-xs font-medium text-[color:var(--color-primary)]"
        onClick={onToggleHandler}
      >
        <ToggleIcon size={RICH_RULES_ICON_SIZE} aria-hidden="true" />
        {RICH_RULES_COPY.previewToggle}
      </button>
      {isOpen && (
        <div className="rounded-md bg-[color:var(--color-tint-2)] px-3 py-2 text-sm text-[color:var(--color-ink)] [&_ol]:m-0 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:m-0 [&_ul]:m-0 [&_ul]:list-disc [&_ul]:pl-5">
          {markdown ? (
            <Markdown skipHtml allowedElements={RICH_RULES_ALLOWED_ELEMENTS}>
              {markdown}
            </Markdown>
          ) : (
            <span className="text-[color:var(--color-muted)]">{RICH_RULES_COPY.previewEmpty}</span>
          )}
        </div>
      )}
    </div>
  );
};
