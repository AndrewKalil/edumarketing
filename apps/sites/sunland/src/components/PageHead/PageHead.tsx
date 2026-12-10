import cn from "classnames";
import { Link } from "react-router-dom";

import { AppRoute } from "~constants";
import { BREADCRUMB_HOME_LABEL, BREADCRUMB_LABEL } from "~constants/copy/common";
import ui from "~styles/ui.module.scss";

import styles from "./PageHead.module.scss";
import type { PageHeadProps } from "./PageHead.types";

export const PageHead = (props: PageHeadProps) => {
  const { title, lede, parents = [], current, aside } = props;

  return (
    <section className={styles.head}>
      <div className={cn(ui.wrap, Boolean(aside) && styles.split)}>
        <div>
          <nav aria-label={BREADCRUMB_LABEL} className={styles.crumb}>
            <Link to={AppRoute.Home}>{BREADCRUMB_HOME_LABEL}</Link>
            {parents.map((parent) => (
              <span key={parent.label}>
                {" / "}
                <Link to={parent.to}>{parent.label}</Link>
              </span>
            ))}
            {current && <span aria-current="page"> / {current}</span>}
          </nav>
          <h1 className={cn(ui.h1, styles.title)}>{title}</h1>
          {lede && <p className={cn(ui.lede, styles.lede)}>{lede}</p>}
        </div>
        {aside && <div className={ui.buttons}>{aside}</div>}
      </div>
    </section>
  );
};
