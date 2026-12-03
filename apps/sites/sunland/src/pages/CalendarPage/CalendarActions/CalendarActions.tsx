import cn from "classnames";
import { CalendarPlus, ChevronDown } from "lucide-react";

import { SITE_URL } from "~constants";
import { PDF_COPY, SUBSCRIBE_COPY } from "~constants/copy/calendar";
import { useSchool } from "~providers";
import ui from "~styles/ui.module.scss";

import { PDF_MENU_ID } from "./CalendarActions.constants";
import styles from "./CalendarActions.module.scss";
import { getSubscribeLinks } from "./CalendarActions.utils";
import { DownloadButton } from "./DownloadButton";
import { useActionsMenu, usePdfDownload, useSubscribeDialog } from "./hooks";
import { SubscribeDialog } from "./SubscribeDialog";

// One split button: pressing it subscribes, the arrow beside it offers the printable copy.
export const CalendarActions = () => {
  const { name } = useSchool();
  const { dialogRef, onSubscribeHandler } = useSubscribeDialog();
  const { isOpen, rootRef, toggleRef, onToggleHandler, onCloseHandler, onKeyDownHandler } = useActionsMenu();
  const { isBusy, hasFailed, onDownloadHandler } = usePdfDownload(onCloseHandler);
  const links = getSubscribeLinks({ siteUrl: SITE_URL, calendarName: name });

  return (
    <div className={styles.root} onKeyDown={onKeyDownHandler} ref={rootRef}>
      {links ? (
        <div className={styles.split}>
          <button className={cn(ui.button, ui.buttonFill, styles.main)} onClick={onSubscribeHandler} type="button">
            <CalendarPlus aria-hidden="true" size={18} />
            {SUBSCRIBE_COPY.button}
          </button>
          <button
            aria-controls={PDF_MENU_ID}
            aria-expanded={isOpen}
            aria-label={SUBSCRIBE_COPY.moreOptions}
            className={cn(ui.button, ui.buttonFill, styles.toggle)}
            onClick={onToggleHandler}
            ref={toggleRef}
            type="button"
          >
            <ChevronDown aria-hidden="true" size={18} />
          </button>
        </div>
      ) : (
        <DownloadButton className={cn(ui.button, ui.buttonFill)} isBusy={isBusy} onClick={onDownloadHandler} />
      )}
      {links && (
        <div className={styles.menu} hidden={!isOpen} id={PDF_MENU_ID}>
          <DownloadButton className={styles.item} isBusy={isBusy} onClick={onDownloadHandler} />
        </div>
      )}
      {hasFailed && (
        <p className={styles.error} role="alert">
          {PDF_COPY.failed}
        </p>
      )}
      {links && <SubscribeDialog dialogRef={dialogRef} links={links} />}
    </div>
  );
};
