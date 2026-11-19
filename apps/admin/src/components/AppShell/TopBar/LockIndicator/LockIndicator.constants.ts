export const LOCK_INDICATOR_COPY = {
  startEditing: "Start editing",
  doneEditing: "Done editing",
  endsIn: (minutes: number) => `Session ends in ${minutes} min`,
  isEditing: (name: string) => `${name} is editing`,
  someoneEditing: "Someone is editing",
  takeOver: "Take over",
} as const;
