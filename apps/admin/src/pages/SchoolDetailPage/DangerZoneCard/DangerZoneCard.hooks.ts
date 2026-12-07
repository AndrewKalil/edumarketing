import { useCallback } from "react";
import { useDisclosure } from "@kalortech/shared-logic";

import type { DangerZoneCardProps } from "./DangerZoneCard.types";

export const useDangerZoneCard = (props: Pick<DangerZoneCardProps, "isActive" | "onChangeActive">) => {
  const { isActive, onChangeActive } = props;
  const { isOpen, onOpenHandler, onCloseHandler } = useDisclosure();

  // Turning on is harmless and applies at once; turning off asks first, naming the consequence.
  const onPrimaryClickHandler = useCallback(() => {
    if (isActive) {
      onOpenHandler();
      return;
    }
    onChangeActive(true);
  }, [isActive, onChangeActive, onOpenHandler]);

  const onConfirmHandler = useCallback(() => {
    onChangeActive(false);
    onCloseHandler();
  }, [onChangeActive, onCloseHandler]);

  return { isOpen, onPrimaryClickHandler, onConfirmHandler, onCloseHandler };
};
