export enum Band {
  White = "white",
  Tint = "tint",
  Grey = "grey",
}

export interface BandSection<TId extends string> {
  id: TId;
  band: Band;
  isShown: boolean;
}
