import cn from "classnames";

import { PageHead, Photo, PhotoRatio, Section } from "~components";
import { AcademicsSectionId, AppRoute } from "~constants";
import { ACADEMICS_COPY, COURSE_PAGE_COPY } from "~constants/copy/academics";
import { getImageSrcSet, getImageUrl } from "~services";
import ui from "~styles/ui.module.scss";
import { Band } from "~utils";

import { NotFoundPage } from "../NotFoundPage";
import { CourseDetails } from "./CourseDetails";
import { CourseMaterials } from "./CourseMaterials";
import { useCoursePage } from "./CoursePage.hooks";
import { MoreInCategory } from "./MoreInCategory";

export const CoursePage = () => {
  const view = useCoursePage();

  if (view === null) return <NotFoundPage />;
  if (!view) return null;

  const { course, category, taughtIn, tabs, isShared, related } = view;
  const { name, description, imagePath, imageAlt, imagePosition } = course;
  const parents = [
    { label: ACADEMICS_COPY.title, to: AppRoute.Academics },
    { label: COURSE_PAGE_COPY.backToCourses, to: `${AppRoute.Academics}#${AcademicsSectionId.Courses}` },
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
          <CourseDetails subjectArea={category?.name ?? null} taughtIn={taughtIn} />
        </div>
      </Section>
      {tabs.length > 0 && (
        <Section band={Band.Tint}>
          <CourseMaterials isShared={isShared} tabs={tabs} />
        </Section>
      )}
      {category && related.length > 0 && (
        <Section>
          <MoreInCategory categoryName={category.name} courses={related} />
        </Section>
      )}
    </>
  );
};
