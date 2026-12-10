import cn from "classnames";
import { Download } from "lucide-react";

import { BOOKS_COPY } from "~constants/copy/resources";
import ui from "~styles/ui.module.scss";

import styles from "./BooksDownload.module.scss";
import type { BooksDownloadProps } from "./BooksDownload.types";

export const BooksDownload = (props: BooksDownloadProps) => {
  const { isBusy, hasFailed, onDownload } = props;

  return (
    <div className={styles.root}>
      <button
        aria-busy={isBusy}
        className={cn(ui.button, ui.buttonFill)}
        disabled={isBusy}
        onClick={onDownload}
        type="button"
      >
        <Download aria-hidden="true" size={18} />
        {isBusy ? BOOKS_COPY.pdfBusy : BOOKS_COPY.pdfButton}
      </button>
      {hasFailed && <p role="alert">{BOOKS_COPY.pdfFailed}</p>}
    </div>
  );
};
