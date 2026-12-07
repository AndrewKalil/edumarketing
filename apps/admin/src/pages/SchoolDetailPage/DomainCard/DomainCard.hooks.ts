import { useCallback, useEffect, useState } from "react";
import type { ChangeEvent } from "react";

import { SchoolTakenError } from "~services";

import { DOMAIN_CARD_COPY, HOSTNAME_PATTERN } from "./DomainCard.constants";
import type { DomainCardProps } from "./DomainCard.types";

// Autosaves on blur: a valid, changed value is written; an invalid one shows the message and writes nothing.
export const useDomainCard = (props: DomainCardProps) => {
  const { hostname, onSave } = props;
  const [value, setValue] = useState(hostname ?? "");
  const [error, setError] = useState<string | undefined>(undefined);

  useEffect(() => {
    setValue(hostname ?? "");
  }, [hostname]);

  const onChangeHandler = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
    setError(undefined);
  }, []);

  const onBlurHandler = useCallback(async () => {
    const next = value.trim().toLowerCase();
    if (next === (hostname ?? "")) return;
    if (!HOSTNAME_PATTERN.test(next)) {
      setError(DOMAIN_CARD_COPY.invalid);
      return;
    }
    await onSave(next).catch((saveError: unknown) => {
      setError(saveError instanceof SchoolTakenError ? DOMAIN_CARD_COPY.taken : DOMAIN_CARD_COPY.failed);
    });
  }, [value, hostname, onSave]);

  return { value, error, onChangeHandler, onBlurHandler };
};
