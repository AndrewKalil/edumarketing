import { PopConfirmButton } from "@kalortech/shared-components";
import { Tag } from "antd";
import cn from "classnames";
import { Archive, ChevronDown, ChevronRight } from "lucide-react";

import {
  UNIFORM_GROUP_CARD_COPY,
  UNIFORM_SMALL_ICON_SIZE,
  UNIFORMS_PAGE_COPY,
} from "../../UniformsPage.constants";
import { getUniformIssueLabels } from "../../UniformsPage.utils";
import { UniformGroupNameInput } from "../UniformGroupNameInput";
import { UniformGroupThumbnails } from "../UniformGroupThumbnails";
import type { UniformGroupHeaderProps } from "./UniformGroupHeader.types";

const TOGGLE_BUTTON_CLASS_NAME =
  "flex min-w-0 cursor-pointer items-center gap-3 rounded-md border-0 bg-transparent p-0 text-left text-[color:var(--color-primary)]";

// Collapsed: one clickable row (name, a few photos). Open: the name becomes an input and the header sticks under the
// topbar so the group's name and actions stay in view while its photos scroll.
export const UniformGroupHeader = (props: UniformGroupHeaderProps) => {
  const { group, optionCount, issues, isOpen, bodyId, onToggle, onArchive } = props;
  const title = group.label || UNIFORMS_PAGE_COPY.untitledGroup;
  const ToggleIcon = isOpen ? ChevronDown : ChevronRight;
  const issueLabels = getUniformIssueLabels(issues);
  const toggleLabel = isOpen ? UNIFORM_GROUP_CARD_COPY.collapse(title) : UNIFORM_GROUP_CARD_COPY.expand(title);

  return (
    <header
      className={cn(
        "flex items-center gap-3 rounded-t-lg bg-[color:var(--color-white)] px-5 py-3",
        isOpen && "sticky top-[var(--topbar-height)] z-10 border-0 border-b border-solid border-[color:var(--color-line)]",
      )}
    >
      {isOpen ? (
        <>
          <button
            type="button"
            aria-label={toggleLabel}
            aria-expanded
            aria-controls={bodyId}
            className={TOGGLE_BUTTON_CLASS_NAME}
            onClick={onToggle}
          >
            <ToggleIcon size={UNIFORM_SMALL_ICON_SIZE} aria-hidden="true" />
          </button>
          <UniformGroupNameInput group={group} />
        </>
      ) : (
        <button
          type="button"
          aria-label={toggleLabel}
          aria-expanded={false}
          className={cn(TOGGLE_BUTTON_CLASS_NAME, "flex-1")}
          onClick={onToggle}
        >
          <ToggleIcon size={UNIFORM_SMALL_ICON_SIZE} aria-hidden="true" />
          <span className="truncate text-sm font-semibold">{title}</span>
          <UniformGroupThumbnails imageUrls={issues.imageUrls} />
        </button>
      )}
      <span className="ml-auto shrink-0 text-sm text-[color:var(--color-muted)]">
        {UNIFORM_GROUP_CARD_COPY.optionCount(optionCount)}
      </span>
      {issueLabels.map((issueLabel) => (
        <Tag key={issueLabel} color="warning" className="m-0 shrink-0">
          {issueLabel}
        </Tag>
      ))}
      <PopConfirmButton
        Icon={Archive}
        size={UNIFORM_SMALL_ICON_SIZE}
        type="text"
        tooltip={UNIFORM_GROUP_CARD_COPY.archive}
        title={UNIFORM_GROUP_CARD_COPY.archiveConfirm}
        okText={UNIFORM_GROUP_CARD_COPY.archiveOk}
        cancelText={UNIFORM_GROUP_CARD_COPY.cancel}
        showPopConfirm
        onConfirm={onArchive}
      />
    </header>
  );
};
