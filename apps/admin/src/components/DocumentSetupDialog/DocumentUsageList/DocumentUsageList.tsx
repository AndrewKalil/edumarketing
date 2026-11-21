import { Link } from "react-router-dom";

import { SchoolRoutePath } from "~constants";
import { useCurrentSchool, useDocumentUsage } from "~hooks";
import { DOCUMENT_TYPE_PAGE_AREAS } from "~services";

import { DOCUMENT_USAGE_LIST_COPY } from "./DocumentUsageList.constants";
import type { DocumentUsageListProps } from "./DocumentUsageList.types";

// So staff know what archiving or replacing a document affects.
export const DocumentUsageList = (props: DocumentUsageListProps) => {
  const { documentId, type } = props;
  const usage = useDocumentUsage(documentId);
  const { getSchoolPath } = useCurrentSchool();
  const pageArea = type === null ? null : DOCUMENT_TYPE_PAGE_AREAS[type];
  const announcementsPath = getSchoolPath(SchoolRoutePath.Announcements);

  return (
    <section className="flex flex-col gap-2 border-t border-[color:var(--color-line)] pt-4">
      <h3 className="m-0 text-sm font-semibold text-[color:var(--color-primary)]">{DOCUMENT_USAGE_LIST_COPY.title}</h3>
      {usage.length === 0 && pageArea === null && (
        <p className="m-0 text-sm text-[color:var(--color-muted)]">{DOCUMENT_USAGE_LIST_COPY.empty}</p>
      )}
      {usage.length > 0 && (
        <ul className="m-0 flex list-none flex-col gap-1 p-0">
          {usage.map((item) => (
            <li key={item.announcementId}>
              <Link to={`${announcementsPath}/${item.announcementId}`}>
                {item.title || DOCUMENT_USAGE_LIST_COPY.untitledAnnouncement}
              </Link>
            </li>
          ))}
        </ul>
      )}
      {pageArea !== null && (
        <p className="m-0 text-sm text-[color:var(--color-muted)]">{`${DOCUMENT_USAGE_LIST_COPY.pageAreaPrefix} ${pageArea}.`}</p>
      )}
    </section>
  );
};
