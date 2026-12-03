import cn from "classnames";
import { Download } from "lucide-react";
import { Link } from "react-router-dom";

import { AppRoute } from "~constants";
import { ADMISSIONS_COPY } from "~constants/copy/admissions";
import { getDocumentUrl } from "~services";
import ui from "~styles/ui.module.scss";
import { formatFileSize } from "~utils";

import styles from "./HeadActions.module.scss";
import type { HeadActionsProps } from "./HeadActions.types";

export const HeadActions = (props: HeadActionsProps) => {
  const { form } = props;

  return (
    <>
      {form && (
        <a className={cn(ui.button, ui.buttonFill)} href={getDocumentUrl(form.filePath)} rel="noopener" target="_blank">
          <Download aria-hidden="true" className={styles.icon} />
          {ADMISSIONS_COPY.applicationForm}
          <span className={styles.size}>{formatFileSize(form.sizeBytes)}</span>
        </a>
      )}
      <Link className={cn(ui.button, ui.buttonLine)} to={AppRoute.Contact}>
        {ADMISSIONS_COPY.visit}
      </Link>
      {!form && <p className={styles.noForm}>{ADMISSIONS_COPY.noForm}</p>}
    </>
  );
};
