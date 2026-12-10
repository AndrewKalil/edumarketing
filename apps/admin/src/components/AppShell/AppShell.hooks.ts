import { useEffect } from "react";
import { usePageTitle } from "@kalortech/shared-components";
import { useDisclosure } from "@kalortech/shared-logic";
import { useLocation, useParams } from "react-router-dom";

import { SCHOOL_SLUG_PARAM } from "~constants";
import { useCloseAtDesktopWidth, useCurrentSchoolQuery, useScrollLockGuard } from "~hooks";

import { DOCUMENT_TITLE_SEPARATOR, DOCUMENT_TITLE_SUFFIX } from "./AppShell.constants";

// "{Screen} · {School short name} admin" (design system §14).
const useDocumentTitle = () => {
  const params = useParams();
  const { pageTitle } = usePageTitle();
  const { data: school } = useCurrentSchoolQuery(params[SCHOOL_SLUG_PARAM] ?? "");
  const shortName = school?.shortName;

  useEffect(() => {
    const suffix = [shortName, DOCUMENT_TITLE_SUFFIX].filter(Boolean).join(" ");
    document.title = [pageTitle, suffix].filter(Boolean).join(DOCUMENT_TITLE_SEPARATOR);
  }, [pageTitle, shortName]);
};

export const useAppShell = () => {
  const { pathname } = useLocation();
  const { isOpen, onOpenHandler, onCloseHandler } = useDisclosure();
  useDocumentTitle();
  useScrollLockGuard();
  useCloseAtDesktopWidth(onCloseHandler);

  // Following any link closes the drawer, including links outside the menu.
  useEffect(() => {
    onCloseHandler();
  }, [pathname, onCloseHandler]);

  return { isDrawerOpen: isOpen, onOpenDrawerHandler: onOpenHandler, onCloseDrawerHandler: onCloseHandler };
};
