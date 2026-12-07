import { supabase } from "~integrations/supabase";

import { toDraftRpcError } from "../drafts";
import { RolloverRpc } from "./rollover.constants";
import { toRolloverOptionsPayload, toRolloverPreview } from "./rollover.utils";
import type { PreviewRolloverOptions, RolloverPreview, StartRolloverOptions } from "./rollover.types";

// What the rollover would touch, counted by the server so step 2 matches step 4 exactly.
export const previewSchoolYearRollover = async (options: PreviewRolloverOptions): Promise<RolloverPreview> => {
  const { schoolId, options: rolloverOptions } = options;
  const { data, error } = await supabase.rpc(RolloverRpc.Preview, {
    p_school: schoolId,
    p_options: toRolloverOptionsPayload(rolloverOptions),
  });
  if (error) throw toDraftRpcError(error);
  return toRolloverPreview(data);
};

// Records the whole rollover into my draft; resolves to the new year's id.
export const startSchoolYearToDraft = async (options: StartRolloverOptions): Promise<string> => {
  const { schoolId, label, startsOn, endsOn, options: rolloverOptions } = options;
  const { data, error } = await supabase.rpc(RolloverRpc.Start, {
    p_school: schoolId,
    p_label: label,
    p_starts_on: startsOn,
    p_ends_on: endsOn,
    p_options: toRolloverOptionsPayload(rolloverOptions),
  });
  if (error) throw toDraftRpcError(error);
  return data;
};
