import { useSyncExternalStore } from "react";

const subscribe = (): (() => void) => () => undefined;
const getClientValue = (): boolean => true;
const getServerValue = (): boolean => false;

// False while pre-rendering and during hydration, true afterwards.
export const useIsHydrated = (): boolean => useSyncExternalStore(subscribe, getClientValue, getServerValue);
