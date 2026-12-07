export const REBUILD_QUIET_PERIOD_MINUTES = 5;
export const DEPLOY_HOOK_FAILURE_STATUS = 500;
export const DEPLOY_HOOK_ERROR_STATUS = 400;

export enum RebuildMode {
  Tick = "tick",
  Daily = "daily",
}

export const MESSAGE_INVALID_MODE = "mode must be tick or daily";
