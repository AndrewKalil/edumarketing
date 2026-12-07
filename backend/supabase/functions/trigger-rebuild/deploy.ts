import { ENV_CF_DEPLOY_HOOK_URL } from "../_shared/constants.ts";
import { DEPLOY_HOOK_FAILURE_STATUS } from "./constants.ts";

// Never log the URL: it is a secret. Any failure becomes a status the handler records.
export const callDeployHook = async (): Promise<number> => {
  const url = Deno.env.get(ENV_CF_DEPLOY_HOOK_URL);
  if (!url) return DEPLOY_HOOK_FAILURE_STATUS;
  try {
    const response = await fetch(url, { method: "POST" });
    await response.body?.cancel();
    return response.status;
  } catch {
    return DEPLOY_HOOK_FAILURE_STATUS;
  }
};
