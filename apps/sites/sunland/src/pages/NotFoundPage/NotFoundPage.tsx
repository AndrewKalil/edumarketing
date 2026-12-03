import cn from "classnames";
import { Link } from "react-router-dom";

import { Section } from "~components";
import { NOT_FOUND_LINKS } from "~constants";
import { NOT_FOUND_COPY } from "~constants/copy/notFound";
import { useSchool } from "~providers";
import ui from "~styles/ui.module.scss";

import styles from "./NotFoundPage.module.scss";

export const NotFoundPage = () => {
  const { phone } = useSchool();

  return (
    <Section>
      <meta content="noindex" name="robots" />
      <h1 className={ui.h1}>{NOT_FOUND_COPY.title}</h1>
      <p className={cn(ui.lede, styles.lede)}>{NOT_FOUND_COPY.lede}</p>
      <ul className={cn(ui.rows, styles.links)}>
        {NOT_FOUND_LINKS.map((link) => (
          <li key={link.to}>
            <Link to={link.to}>{link.label}</Link>
          </li>
        ))}
      </ul>
      {phone && (
        <p className={styles.phone}>
          {NOT_FOUND_COPY.phone} <a href={`tel:${phone}`}>{phone}</a>.
        </p>
      )}
    </Section>
  );
};
