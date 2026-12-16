import { HELP_STEP_ICON_SIZE } from "./HelpGuideStep.constants";
import styles from "./HelpGuideStep.module.scss";
import type { HelpGuideStepProps } from "./HelpGuideStep.types";

export const HelpGuideStep = (props: HelpGuideStepProps) => {
  const { step, number } = props;
  const { text, icon: Icon, image } = step;

  return (
    <li className={styles.step}>
      <span className={styles.number} aria-hidden="true">
        {number}
      </span>
      <div className={styles.body}>
        <p className={styles.text}>
          {text}
          {Icon && (
            <span className={styles.chip}>
              <Icon size={HELP_STEP_ICON_SIZE} aria-hidden="true" />
            </span>
          )}
        </p>
        {image && <img className={styles.image} src={image.src} alt={image.alt} loading="lazy" />}
      </div>
    </li>
  );
};
