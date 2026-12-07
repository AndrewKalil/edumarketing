import { SchoolRow } from "../SchoolRow";
import { SCHOOLS_PAGE_COPY } from "../SchoolsPage.constants";
import type { SchoolsTableProps } from "./SchoolsTable.types";

export const SchoolsTable = (props: SchoolsTableProps) => {
  const { schools } = props;
  const { columns } = SCHOOLS_PAGE_COPY;

  return (
    <table className="admin-table">
      <thead>
        <tr>
          <th scope="col">{columns.name}</th>
          <th scope="col">{columns.plan}</th>
          <th scope="col">{columns.domain}</th>
          <th scope="col">{columns.storage}</th>
          <th scope="col">{columns.status}</th>
          <th scope="col">{columns.lastPublish}</th>
        </tr>
      </thead>
      <tbody>
        {schools.map((school) => (
          <SchoolRow key={school.schoolId} school={school} />
        ))}
      </tbody>
    </table>
  );
};
