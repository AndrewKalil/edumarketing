import cn from "classnames";
import { Link } from "react-router-dom";

import { ADMISSIONS_LINK } from "~constants";
import ui from "~styles/ui.module.scss";

import { MobileMenu } from "../MobileMenu";
import { NavMenu } from "../NavMenu";
import { Wordmark } from "../Wordmark";
import styles from "./Masthead.module.scss";

export const Masthead = () => (
  <header className={styles.masthead}>
    <div className={cn(ui.wrap, styles.row)}>
      <Wordmark />
      <nav aria-label="Main" className={styles.desktop}>
        <NavMenu />
        <Link className={cn(ui.button, ui.buttonFill, styles.admissions)} to={ADMISSIONS_LINK.to}>
          {ADMISSIONS_LINK.label}
        </Link>
      </nav>
      <MobileMenu />
    </div>
  </header>
);
