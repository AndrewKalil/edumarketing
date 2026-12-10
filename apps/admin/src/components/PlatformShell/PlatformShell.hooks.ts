import { useEffect, useLayoutEffect } from "react";
import { usePageTitle } from "@kalortech/shared-components";
import { useDisclosure } from "@kalortech/shared-logic";
import { useLocation } from "react-router-dom";

import { PLATFORM_THEME_TOKENS } from "~constants";
import { useCloseAtDesktopWidth, useScrollLockGuard } from "~hooks";
import { applyCssVariables } from "~utils";

import { PLATFORM_DOCUMENT_TITLE_SEPARATOR, PLATFORM_DOCUMENT_TITLE_SUFFIX } from "./PlatformShell.constants";

// Platform screens never wear a school's brand: the neutral tokens go on the page while the shell is mounted.
export const usePlatformShell = () => {
  const { pathname } = useLocation();
  const { pageTitle } = usePageTitle();
  const { isOpen, onOpenHandler, onCloseHandler } = useDisclosure();

  useScrollLockGuard();
  useCloseAtDesktopWidth(onCloseHandler);

  useLayoutEffect(() => applyCssVariables(document.documentElement, PLATFORM_THEME_TOKENS), []);

  useEffect(() => {
    document.title = [pageTitle, PLATFORM_DOCUMENT_TITLE_SUFFIX].filter(Boolean).join(PLATFORM_DOCUMENT_TITLE_SEPARATOR);
  }, [pageTitle]);

  // Following any link closes the drawer.
  useEffect(() => {
    onCloseHandler();
  }, [pathname, onCloseHandler]);

  return { isDrawerOpen: isOpen, onOpenDrawerHandler: onOpenHandler, onCloseDrawerHandler: onCloseHandler };
};
