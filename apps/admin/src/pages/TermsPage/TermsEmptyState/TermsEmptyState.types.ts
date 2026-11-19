export interface TermsEmptyStateProps {
  yearLabel: string;
  // The year terms can be copied from; null hides the button (no earlier year, or it has no terms).
  previousYearLabel: string | null;
  isReadOnly: boolean;
  onAddTerm: () => void;
  onCopyPrevious: () => void;
}
