export interface RebuildDetail {
  pendingSchools: number;
  lastFiredAt: string | null;
  lastStatus: number | null;
  consecutiveFailures: number;
}

export interface HealthDeps {
  pingDatabase: () => Promise<void>;
  getRebuildDetail: () => Promise<RebuildDetail>;
  now: () => Date;
}
