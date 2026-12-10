import cn from "classnames";

import { PageHead, Photo, PhotoRatio, Section } from "~components";
import { AppRoute } from "~constants";
import { ACADEMICS_COPY, COURSE_PAGE_COPY } from "~constants/copy/academics";
import { getImageSrcSet, getImageUrl } from "~services";
import ui from "~styles/ui.module.scss";
import { Band } from "~utils";

import { NotFoundPage } from "../NotFoundPage";
import { CourseDetails } from "./CourseDetails";
import { CourseMaterials } from "./CourseMaterials";
import { useCourseGradeSearch, useCoursePage } from "./CoursePage.hooks";
import { MoreInCategory } from "./MoreInCategory";

export const CoursePage = () => {
  const view = useCoursePage();
  const gradeSearch = useCourseGradeSearch();

  if (view === null) return <NotFoundPage />;
  if (!view) return null;

  const { course, category, taughtIn, tabs, isShared, hasMaterials, related } = view;
  const { name, description, imagePath, imageAlt, imagePosition } = course;
  const parents = [
    { label: ACADEMICS_COPY.title, to: AppRoute.Academics },
    { label: COURSE_PAGE_COPY.backToCourses, to: { pathname: AppRoute.Courses, search: gradeSearch } },
  ];

  return (
    <>
      <PageHead current={name} lede={description ?? undefined} parents={parents} title={name} />
      <Section className={cn(imagePath && ui.split57)} isAfterHead>
        {imagePath && (
          <Photo
            alt={imageAlt ?? ""}
            position={imagePosition}
            ratio={PhotoRatio.Wide}
            sizes="(max-width: 960px) 100vw, 480px"
            src={getImageUrl(imagePath)}
            srcSet={getImageSrcSet(imagePath)}
          />
        )}
        <div className={cn(!imagePath && ui.measure)}>
          <CourseDetails category={category} taughtIn={taughtIn} />
        </div>
      </Section>
      {hasMaterials && (
        <Section band={Band.Tint}>
          <CourseMaterials isShared={isShared} tabs={tabs} />
        </Section>
      )}
      {category && related.length > 0 && (
        <Section>
          <MoreInCategory category={category} courses={related} />
        </Section>
      )}
    </>
  );
};
