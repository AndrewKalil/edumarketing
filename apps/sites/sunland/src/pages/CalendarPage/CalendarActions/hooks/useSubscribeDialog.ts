import { useCallback, useRef } from "react";

export const useSubscribeDialog = () => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const onSubscribeHandler = useCallback(() => dialogRef.current?.showModal(), []);
  return { dialogRef, onSubscribeHandler };
};
