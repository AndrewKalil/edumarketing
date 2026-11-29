import type { CourseCell, CourseGrid, CourseGridCell, CourseGridRow, CourseLevel, CourseSubject } from "@edumarketing/domain";

export interface CourseGridProps {
  // Live levels and subjects as the person sees them (archived hidden, in website order).
  levels: CourseLevel[];
  subjects: CourseSubject[];
  // Every cell, including those of archived levels and subjects.
  cells: CourseCell[];
  // Ids of rows created in my draft; removing one deletes it instead of archiving.
  newLevelIds: ReadonlySet<string>;
  newSubjectIds: ReadonlySet<string>;
}

// A grid row as the sortable list needs it: with an id.
export interface CourseGridSortableRow extends CourseGridRow {
  id: string;
}

export interface CommitCellOptions {
  subjectId: string;
  levelId: string;
  // Absent while the cell has never been typed into.
  cellId?: string;
  previousText: string;
  text: string;
}

export enum CourseGridLayout {
  Desktop = "desktop",
  Mobile = "mobile",
}

export interface CourseGridHandlers {
  onAddColumn: () => void;
  onRequestRemoveColumn: (level: CourseLevel) => void;
  onMoveSubject: (row: CourseGridRow, delta: number) => void;
  onReorderSubjects: (rows: CourseGridSortableRow[]) => void;
  onDuplicateSubject: (row: CourseGridRow) => void;
  onRemoveSubject: (row: CourseGridRow) => void;
  onCommitCell: (options: CommitCellOptions) => void;
  onFocused: () => void;
}

// What every layout of the grid (table, cards) needs to draw and edit it.
export interface CourseGridLayoutProps {
  grid: CourseGrid;
  sortableRows: CourseGridSortableRow[];
  isReadOnly: boolean;
  focusSubjectId: string | null;
  focusLevelId: string | null;
  handlers: CourseGridHandlers;
}

export interface CourseGridHeaderProps {
  levels: CourseLevel[];
  isReadOnly: boolean;
  focusLevelId: string | null;
  handlers: Pick<CourseGridHandlers, "onAddColumn" | "onRequestRemoveColumn" | "onFocused">;
}

export interface CourseGridRowProps {
  row: CourseGridRow;
  index: number;
  total: number;
  levels: CourseLevel[];
  isReadOnly: boolean;
  shouldFocus: boolean;
  handlers: CourseGridHandlers;
}

export interface CourseCellProps {
  subject: CourseSubject;
  level: CourseLevel;
  cell: CourseGridCell;
  isReadOnly: boolean;
  onCommit: CourseGridHandlers["onCommitCell"];
}

export interface CourseCellEditorProps {
  ariaLabel: string;
  cell: CourseGridCell;
  subjectId: string;
  levelId: string;
  autoFocus?: boolean;
  isReadOnly?: boolean;
  onCommit: CourseGridHandlers["onCommitCell"];
  // Called after the text is committed (blur, Enter or Escape).
  onDone?: () => void;
}

export interface GridInputProps {
  tableName: string;
  rowId: string;
  field: string;
  effectiveValue: string;
  ariaLabel: string;
  placeholder: string;
  layout: CourseGridLayout;
  isReadOnly: boolean;
  isStrong?: boolean;
  shouldFocus?: boolean;
  onFocused?: () => void;
}

export interface SubjectMenuProps {
  row: CourseGridRow;
  index: number;
  total: number;
  handlers: Pick<CourseGridHandlers, "onMoveSubject" | "onDuplicateSubject" | "onRemoveSubject">;
}

export interface CourseCardProps {
  row: CourseGridRow;
  index: number;
  total: number;
  levels: CourseLevel[];
  isReadOnly: boolean;
  shouldFocus: boolean;
  handlers: CourseGridHandlers;
}

export interface RemoveColumnDialogProps {
  level: CourseLevel | null;
  filledCount: number;
  onCancel: () => void;
  onConfirm: () => void;
}

export interface GridTemplateOptions {
  levelCount: number;
  hasAddColumn: boolean;
}

export interface MoveItemOptions<TItem> {
  items: TItem[];
  from: number;
  to: number;
}

export interface KeyedCourseItem {
  key: string;
  text: string;
}
