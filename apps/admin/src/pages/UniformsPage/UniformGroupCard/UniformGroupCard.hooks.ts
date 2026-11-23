import { useCallback } from "react";

import type { UniformOption } from "~services";

import { useUniformOptionIssues } from "../hooks";
import type { UniformGroupCardProps } from "./UniformGroupCard.types";

// Binds the page-level handlers to this card's group id and reads what is missing in its options.
export const useUniformGroupCard = (props: UniformGroupCardProps) => {
  const { group, options, onToggle, onArchive, onAddOption, onReorderOptions } = props;
  const { id } = group;
  const issues = useUniformOptionIssues(options);

  const onToggleHandler = useCallback(() => onToggle(id), [onToggle, id]);
  const onArchiveHandler = useCallback(() => onArchive(id), [onArchive, id]);
  const onAddOptionHandler = useCallback(() => onAddOption(id), [onAddOption, id]);
  const onReorderOptionsHandler = useCallback(
    (items: UniformOption[]) => onReorderOptions(id, items),
    [onReorderOptions, id],
  );

  return { issues, onToggleHandler, onArchiveHandler, onAddOptionHandler, onReorderOptionsHandler };
};
