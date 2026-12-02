import { Link, useMatches } from "react-router-dom";

import { Section } from "~components";
import { AppRoute } from "~constants";
import ui from "~styles/ui.module.scss";
import type { RouteHandle } from "~types";

import { PLACEHOLDER_COPY } from "./PlaceholderPage.constants";
import styles from "./PlaceholderPage.module.scss";

// Stands in for a page whose ticket has not landed, so no menu link is broken.
export const PlaceholderPage = () => {
  const matches = useMatches();
  const title = (matches[matches.length - 1]?.handle as RouteHandle | undefined)?.title;

  return (
    <Section>
      <p className={styles.crumb}>
        <Link to={AppRoute.Home}>{PLACEHOLDER_COPY.home}</Link> / {title}
      </p>
      <h1 className={ui.h1}>{title}</h1>
      <p className={styles.body}>{PLACEHOLDER_COPY.body}</p>
      <p>
        <Link className={ui.more} to={AppRoute.Home}>
          {PLACEHOLDER_COPY.link}
        </Link>
      </p>
    </Section>
  );
};
