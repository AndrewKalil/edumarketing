import cn from "classnames";

import { DownloadLink, EmptyNote, Section } from "~components";
import { FEES_COPY, FORMS_COPY } from "~constants/copy/resources";
import { useDetailText } from "~hooks";
import { getDocumentUrl } from "~services";
import ui from "~styles/ui.module.scss";
import { Band } from "~utils";

import { ResourcesSectionId } from "../ResourcesPage.constants";
import styles from "./FeesAndForms.module.scss";
import type { FeesAndFormsProps } from "./FeesAndForms.types";

export const FeesAndForms = (props: FeesAndFormsProps) => {
  const { forms, paymentMethods } = props;
  const { toText } = useDetailText();

  return (
    <Section band={Band.Tint} className={ui.grid2} id={ResourcesSectionId.Fees}>
      <div>
        <h2 className={ui.h2}>{FEES_COPY.heading}</h2>
        {paymentMethods.length > 0 ? (
          <>
            <p>{FEES_COPY.intro}</p>
            <ul className={cn(ui.rows, styles.methods)}>
              {paymentMethods.map((method) => (
                <li key={method.id}>
                  <h3 className={styles.method}>{toText(method.title)}</h3>
                  <span>{method.details && toText(method.details)}</span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <EmptyNote isOnTint text={FEES_COPY.emptyText} title={FEES_COPY.emptyTitle} />
        )}
      </div>
      <div className={styles.anchor} id={ResourcesSectionId.Forms}>
        <h2 className={ui.h2}>{FORMS_COPY.heading}</h2>
        {forms.length > 0 ? (
          <ul className={ui.rows}>
            {forms.map((form) => (
              <li key={form.id}>
                <DownloadLink href={getDocumentUrl(form.filePath)} label={form.name} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyNote isOnTint text={FORMS_COPY.emptyText} title={FORMS_COPY.emptyTitle} />
        )}
      </div>
    </Section>
  );
};
