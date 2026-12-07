import { CONTACT_FORM_COPY } from "~constants/copy/contact";
import ui from "~styles/ui.module.scss";

import styles from "./FormSuccess.module.scss";
import type { FormSuccessProps } from "./FormSuccess.types";

export const FormSuccess = (props: FormSuccessProps) => {
  const { onSendAnother } = props;
  const { title, text, another } = CONTACT_FORM_COPY.success;

  return (
    <div className={styles.box} role="status">
      <p className={styles.title}>{title}</p>
      <p className={styles.text}>{text}</p>
      <button className={styles.another} type="button" onClick={onSendAnother}>
        <span className={ui.more}>{another}</span>
      </button>
    </div>
  );
};
