import { DivisionListRow } from "./DivisionListRow";
import type { DivisionListProps } from "./DivisionList.types";

// The chart on a phone: an indented list in tree order.
export const DivisionList = (props: DivisionListProps) => {
  const { items, isReadOnly, onEdit, onInsert } = props;

  return (
    <ul className="m-0 flex list-none flex-col p-0 md:hidden">
      {items.map((item) => (
        <DivisionListRow key={item.view.division.id} item={item} isReadOnly={isReadOnly} onEdit={onEdit} onInsert={onInsert} />
      ))}
    </ul>
  );
};
