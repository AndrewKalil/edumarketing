import cn from "classnames";
import { Link } from "react-router-dom";

import { Section } from "~components";
import { INTRO_COPY } from "~constants/copy/home";
import ui from "~styles/ui.module.scss";

import styles from "./IntroSection.module.scss";
import type { IntroSectionProps } from "./IntroSection.types";

export const IntroSection = (props: IntroSectionProps) => {
  const { band } = props;
  const { heading, paragraphs, primaryAction, secondaryAction } = INTRO_COPY;

  return (
    <Section band={band} className={ui.split57}>
      <h2 className={ui.h2}>{heading}</h2>
      <div>
        {paragraphs.map((paragraph) => (
          <p className={styles.body} key={paragraph}>
            {paragraph}
          </p>
        ))}
        <div className={cn(ui.buttons, styles.actions)}>
          <Link className={cn(ui.button, ui.buttonFill)} to={primaryAction.to}>
            {primaryAction.label}
          </Link>
          <Link className={cn(ui.button, ui.buttonLine)} to={secondaryAction.to}>
            {secondaryAction.label}
          </Link>
        </div>
      </div>
    </Section>
  );
};
