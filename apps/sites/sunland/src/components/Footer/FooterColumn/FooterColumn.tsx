import { Link } from "react-router-dom";

import styles from "./FooterColumn.module.scss";
import type { FooterColumnProps } from "./FooterColumn.types";

export const FooterColumn = (props: FooterColumnProps) => {
  const { title, links, children } = props;

  return (
    <div>
      <h3 className={styles.title}>{title}</h3>
      <ul className={styles.list}>
        {links.map((link) => (
          <li key={link.label}>
            <Link to={link.to}>{link.label}</Link>
          </li>
        ))}
        {children}
      </ul>
    </div>
  );
};
