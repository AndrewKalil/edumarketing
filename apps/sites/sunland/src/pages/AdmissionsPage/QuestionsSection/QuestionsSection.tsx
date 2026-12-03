import { Link } from "react-router-dom";

import { Section } from "~components";
import { AppRoute } from "~constants";
import { QUESTIONS_COPY } from "~constants/copy/admissions";
import { useSchool } from "~providers";
import ui from "~styles/ui.module.scss";

import styles from "./QuestionsSection.module.scss";
import { getQuestionsText } from "./QuestionsSection.utils";

export const QuestionsSection = () => {
  const { phone, email } = useSchool();

  return (
    <Section isCompact className={styles.split}>
      <h2 className={styles.heading}>{QUESTIONS_COPY.heading}</h2>
      <p className={ui.lede}>
        {getQuestionsText({ phone, email })} <Link to={AppRoute.Contact}>{QUESTIONS_COPY.link}</Link>
      </p>
    </Section>
  );
};
