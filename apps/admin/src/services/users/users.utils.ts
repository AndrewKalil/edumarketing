import { FUNCTIONS_URL, SUPABASE_ANON_KEY } from "~constants";
import { supabase } from "~integrations/supabase";

import {
  EDGE_FUNCTION_FALLBACK_MESSAGE,
  EDGE_FUNCTION_NETWORK_MESSAGE,
} from "./users.constants";
import type { CallEdgeFunctionParams, EdgeFunctionResponse } from "./users.types";

export class EdgeFunctionError extends Error {
  readonly code: string;

  constructor(code: string, message: string) {
    super(message);
    this.name = "EdgeFunctionError";
    this.code = code;
  }
}

// Edge functions authorise with the signed-in user's JWT, so they run under that user's rights.
export const callEdgeFunction = async (params: CallEdgeFunctionParams): Promise<EdgeFunctionResponse> => {
  const { name, body } = params;
  const { data } = await supabase.auth.getSession();
  const response = await fetch(`${FUNCTIONS_URL}/${name}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${data.session?.access_token ?? SUPABASE_ANON_KEY}`,
    },
    body: JSON.stringify(body),
  }).catch(() => {
    throw new EdgeFunctionError("NETWORK", EDGE_FUNCTION_NETWORK_MESSAGE);
  });
  const payload = (await response.json().catch(() => null)) as EdgeFunctionResponse | null;
  if (!response.ok || !payload?.ok) {
    throw new EdgeFunctionError(payload?.code ?? "INTERNAL", payload?.message ?? EDGE_FUNCTION_FALLBACK_MESSAGE);
  }
  return payload;
};
