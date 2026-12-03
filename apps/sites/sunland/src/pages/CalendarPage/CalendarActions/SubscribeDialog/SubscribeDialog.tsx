import cn from "classnames";

import { SUBSCRIBE_COPY } from "~constants/copy/calendar";
import ui from "~styles/ui.module.scss";

import { useCopyLink } from "./SubscribeDialog.hooks";
import styles from "./SubscribeDialog.module.scss";
import type { SubscribeDialogProps } from "./SubscribeDialog.types";

export const SubscribeDialog = (props: SubscribeDialogProps) => {
  const { dialogRef, links } = props;
  const { feed, apple, google, outlook } = links;
  const { isCopied, onCopyHandler, onSelectHandler } = useCopyLink(feed);

  return (
    <dialog aria-labelledby="subscribe-heading" className={styles.dialog} ref={dialogRef}>
      <h2 className={styles.heading} id="subscribe-heading">
        {SUBSCRIBE_COPY.heading}
      </h2>
      <p className={styles.text}>{SUBSCRIBE_COPY.intro}</p>
      <div className={styles.choices}>
        <a className={cn(ui.button, ui.buttonLine)} href={apple}>
          {SUBSCRIBE_COPY.apple}
        </a>
        <a className={cn(ui.button, ui.buttonLine)} href={google} rel="noopener" target="_blank">
          {SUBSCRIBE_COPY.google}
        </a>
        <a className={cn(ui.button, ui.buttonLine)} href={outlook} rel="noopener" target="_blank">
          {SUBSCRIBE_COPY.outlook}
        </a>
      </div>
      <div className={styles.copy}>
        <input aria-label={SUBSCRIBE_COPY.linkLabel} className={styles.link} onFocus={onSelectHandler} readOnly value={feed} />
        <button aria-live="polite" className={cn(ui.button, ui.buttonLine)} onClick={onCopyHandler} type="button">
          {isCopied ? SUBSCRIBE_COPY.copied : SUBSCRIBE_COPY.copy}
        </button>
      </div>
      <p className={styles.note}>{SUBSCRIBE_COPY.androidNote}</p>
      <p className={styles.note}>{SUBSCRIBE_COPY.workNote}</p>
      <form className={styles.footer} method="dialog">
        <button className={cn(ui.button, ui.buttonFill)} type="submit">
          {SUBSCRIBE_COPY.close}
        </button>
      </form>
    </dialog>
  );
};
