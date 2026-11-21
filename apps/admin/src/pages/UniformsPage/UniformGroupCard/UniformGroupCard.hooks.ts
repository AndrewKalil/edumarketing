import { useCallback } from "react";

import type { UniformOption } from "~services";

import type { UniformGroupCardProps } from "./UniformGroupCard.types";

// Binds the page-level handlers to this card's group id.
export const useUniformGroupCard = (props: UniformGroupCardProps) => {
  const { group, onArchive, onAddOption, onReorderOptions } = props;
  const { id } = group;

  const onArchiveHandler = useCallback(() => onArchive(id), [onArchive, id]);
  const onAddOptionHandler = useCallback(() => onAddOption(id), [onAddOption, id]);
  const onReorderOptionsHandler = useCallback((items: UniformOption[]) => onReorderOptions(id, items), [onReorderOptions, id]);

  return { onArchiveHandler, onAddOptionHandler, onReorderOptionsHandler };
};
