// Edit-lock removed (ticket 35-remove-edit-lock). All fields are always editable.
// Kept as a no-op hook so field wrappers need only an import path change.
export const useIsReadOnly = (): boolean => false;
