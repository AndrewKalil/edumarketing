import { Markdown } from "~components";
import { useDetailText } from "~hooks";

import styles from "./Steps.module.scss";
import type { StepsProps } from "./Steps.types";

// CSS counts the steps, so reordering them in the admin renumbers them.
export const Steps = (props: StepsProps) => {
  const { steps } = props;
  const { toText, toMarkdown } = useDetailText();

  return (
    <ol className={styles.steps}>
      {steps.map((step) => (
        <li className={styles.step} key={step.id}>
          <div>
            <h3 className={styles.title}>{toText(step.title)}</h3>
            {step.bodyMd && <Markdown text={toMarkdown(step.bodyMd)} />}
          </div>
        </li>
      ))}
    </ol>
  );
};
