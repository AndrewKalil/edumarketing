import styles from "./ContactField.module.scss";
import type { ContactFieldProps } from "./ContactField.types";

export const ContactField = (props: ContactFieldProps) => {
  const { id, label, error, children } = props;

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      {children}
      {error && (
        <p className={styles.error} id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
};
