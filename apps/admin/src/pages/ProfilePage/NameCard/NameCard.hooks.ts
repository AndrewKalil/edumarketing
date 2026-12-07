import { useFormik } from "@kalortech/shared-logic";
import { message } from "antd";

import { useSession } from "~providers";
import { updateProfileName } from "~services";

import { NAME_CARD_COPY, NAME_CARD_SCHEMA } from "./NameCard.constants";

export const useNameCard = () => {
  const { user } = useSession();
  const metadataName: unknown = user?.user_metadata?.full_name;
  const currentName = typeof metadataName === "string" ? metadataName : "";

  return useFormik({
    initialValues: { name: currentName },
    validationSchema: NAME_CARD_SCHEMA,
    enableReinitialize: true,
    onSubmit: async (formValues) => {
      if (!user) return;
      try {
        await updateProfileName({ userId: user.id, name: formValues.name.trim() });
        message.success(NAME_CARD_COPY.saved);
      } catch {
        message.error(NAME_CARD_COPY.failed);
      }
    },
  });
};
