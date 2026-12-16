import { ArrowLeft } from "lucide-react";
import { Link, Navigate } from "react-router-dom";

import { SchoolRoutePath } from "~constants";
import { useSetPageTitle } from "~hooks";
import { HELP_PAGE_COPY } from "~pages/HelpPage";

import { HELP_BACK_ICON_SIZE, HELP_GUIDE_COPY } from "./HelpGuidePage.constants";
import { useHelpGuidePage } from "./HelpGuidePage.hooks";
import styles from "./HelpGuidePage.module.scss";
import { HelpGuideStep } from "./HelpGuideStep";

export const HelpGuidePage = () => {
  const { guide, related } = useHelpGuidePage();
  useSetPageTitle(guide?.title ?? HELP_PAGE_COPY.title);

  if (!guide) return <Navigate to={`../${SchoolRoutePath.Help}`} replace />;

  return (
    <div className={styles.page}>
      <Link className={styles.back} to={`../${SchoolRoutePath.Help}`}>
        <ArrowLeft size={HELP_BACK_ICON_SIZE} aria-hidden="true" />
        {HELP_GUIDE_COPY.back}
      </Link>
      <article className={styles.sheet}>
        <p className={styles.summary}>{guide.summary}</p>
        <ol className={styles.steps}>
          {guide.steps.map((step, index) => (
            <HelpGuideStep key={step.text} step={step} number={index + 1} />
          ))}
        </ol>
        {guide.tips && (
          <section>
            <h2 className={styles.heading}>{HELP_GUIDE_COPY.tips}</h2>
            <ul className={styles.tips}>
              {guide.tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </section>
        )}
        {related.length > 0 && (
          <section>
            <h2 className={styles.heading}>{HELP_GUIDE_COPY.related}</h2>
            <ul className={styles.tips}>
              {related.map((other) => (
                <li key={other.id}>
                  <Link className={styles.related} to={`../${SchoolRoutePath.Help}/${other.id}`}>{other.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </div>
  );
};
