import { useCallback } from "react";
import { getUniqueSlug } from "@edumarketing/domain";
import { Modal } from "antd";
import { useNavigate } from "react-router-dom";

import { useAutosaveRow, usePermissions } from "~hooks";
import { useDraftStatus } from "~providers";
import { COURSE_GRADES_TABLE, COURSES_TABLE } from "~services";

import { COURSE_ACTIONS_COPY, COURSE_PAGE_COPY } from "../CourseEditPage.constants";
import { getDuplicateChanges } from "../CourseEditPage.utils";
import type { CourseActionsProps } from "./CourseActions.types";

// Duplicate and archive for anyone who can edit; delete only for school admins, and only for a course made in my
// draft (a live course is archived instead). The top bar renders outside the page's route, so paths are absolute.
export const useCourseActions = (props: CourseActionsProps) => {
  const { course, courseRows, isNew, newCourseGradeIds, takenSlugs, nextSortOrder, coursesPath } = props;
  const navigate = useNavigate();
  const { enqueue } = useDraftStatus();
  const { archiveRow, deleteRow } = useAutosaveRow();
  const { can } = usePermissions();
  const canDelete = can.deleteContent();

  const removeDraftCourse = useCallback(() => {
    courseRows
      .filter((row) => newCourseGradeIds.has(row.id))
      .forEach((row) => deleteRow({ tableName: COURSE_GRADES_TABLE, rowId: row.id }));
    deleteRow({ tableName: COURSES_TABLE, rowId: course.id });
  }, [courseRows, newCourseGradeIds, deleteRow, course.id]);

  const onDuplicateHandler = useCallback(() => {
    const copyId = crypto.randomUUID();
    const changes = getDuplicateChanges({
      course,
      rows: courseRows,
      copyId,
      name: `${course.name} ${COURSE_PAGE_COPY.copyNameSuffix}`,
      slug: getUniqueSlug(`${course.name} ${COURSE_PAGE_COPY.copySlugSuffix}`, takenSlugs),
      sortOrder: nextSortOrder,
    });
    enqueue({ changes, isBatch: true });
    navigate(`${coursesPath}/${copyId}`);
  }, [course, courseRows, takenSlugs, nextSortOrder, enqueue, navigate, coursesPath]);

  // A course made in this draft has nothing live to archive, so it leaves the draft instead.
  const onArchiveHandler = useCallback(() => {
    if (isNew) removeDraftCourse();
    else archiveRow({ tableName: COURSES_TABLE, rowId: course.id });
    navigate(coursesPath);
  }, [isNew, removeDraftCourse, archiveRow, course.id, navigate, coursesPath]);

  const onDeleteHandler = useCallback(() => {
    Modal.confirm({
      title: COURSE_ACTIONS_COPY.confirmTitle,
      content: COURSE_ACTIONS_COPY.confirmContent,
      okText: COURSE_ACTIONS_COPY.confirmOk,
      cancelText: COURSE_ACTIONS_COPY.confirmCancel,
      okButtonProps: { danger: true },
      onOk: () => {
        removeDraftCourse();
        navigate(coursesPath);
      },
    });
  }, [removeDraftCourse, navigate, coursesPath]);

  return { canDelete, isDeletable: isNew, onDuplicateHandler, onArchiveHandler, onDeleteHandler };
};
