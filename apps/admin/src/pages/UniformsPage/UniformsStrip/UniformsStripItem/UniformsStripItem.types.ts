export enum UniformsStripTone {
  Set = "set",
  Unset = "unset",
}

export interface UniformsStripItemProps {
  title: string;
  status: string;
  linkText: string;
  // Gives the link a name that is unique on the page ("Change uniform guide in Documents").
  linkLabel: string;
  linkPath: string;
  // A small status dot before the status text. Omitted when the item has no state to show.
  tone?: UniformsStripTone;
}
