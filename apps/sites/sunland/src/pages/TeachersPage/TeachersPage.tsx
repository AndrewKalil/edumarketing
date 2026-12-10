import { EmptyNote, PageHead, Section } from "~components";
import { AppRoute } from "~constants";
import { TEACHERS_COPY } from "~constants/copy/teachers";
import ui from "~styles/ui.module.scss";
import { Band } from "~utils";

import { TeacherCard } from "./TeacherCard";
import { useTeachersPage } from "./TeachersPage.hooks";
import styles from "./TeachersPage.module.scss";

export const TeachersPage = () => {
  const { teachers } = useTeachersPage();

  return (
    <>
      <PageHead
        current={TEACHERS_COPY.crumb}
        lede={TEACHERS_COPY.lede}
        parents={[{ label: "About us", to: AppRoute.About }]}
        title={TEACHERS_COPY.title}
      />
      <Section band={Band.Grey} isAfterHead>
        {teachers.length > 0 ? (
          <ul aria-label={TEACHERS_COPY.listLabel} className={`${ui.rows} ${styles.list}`}>
            {teachers.map((teacher) => (
              <li key={teacher.person.id}>
                <TeacherCard teacher={teacher} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyNote text={TEACHERS_COPY.emptyText} title={TEACHERS_COPY.emptyTitle} />
        )}
      </Section>
    </>
  );
};
