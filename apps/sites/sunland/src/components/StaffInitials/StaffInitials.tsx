import styles from "./StaffInitials.module.scss";
import { getInitials } from "./StaffInitials.utils";
import type { StaffInitialsProps } from "./StaffInitials.types";

export const StaffInitials = (props: StaffInitialsProps) => {
  const { fullName } = props;

  return (
    <span aria-hidden="true" className={styles.initials}>
      {getInitials(fullName)}
    </span>
  );
};
