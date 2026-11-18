import { useCallback, useState } from "react";

export const useReloginModal = () => {
  const [sentToEmail, setSentToEmail] = useState<string | null>(null);

  const onMagicLinkSentHandler = useCallback((email: string) => {
    setSentToEmail(email);
  }, []);

  const onUseDifferentEmailHandler = useCallback(() => {
    setSentToEmail(null);
  }, []);

  return { sentToEmail, onMagicLinkSentHandler, onUseDifferentEmailHandler };
};
