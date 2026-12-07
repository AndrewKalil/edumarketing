export interface RebuildDeps {
  claimDue: (quietPeriodMinutes: number) => Promise<string[]>;
  claimAll: () => Promise<string[]>;
  callDeployHook: () => Promise<number>;
  recordResult: (schoolIds: string[], status: number) => Promise<void>;
}
