import { useCallback, useMemo } from "react";
import { ChangeOp, getPersonTitle } from "@edumarketing/domain";

import { AutosaveMode, useAutosaveField } from "~hooks";
import { useDraftStatus } from "~providers";
import { PEOPLE_TABLE, PersonField } from "~services";

import { getPersonInputId } from "../../PeoplePage.utils";
import { TITLE_FIELD_ID_SUFFIX } from "./TitleOverrideField.constants";
import type { TitleOverrideFieldProps } from "./TitleOverrideField.types";

export const useTitleOverrideField = (props: TitleOverrideFieldProps) => {
  const { person } = props;
  const { enqueue } = useDraftStatus();

  // What the website would show with no override: this is what the field starts with.
  const derivedTitle = useMemo(() => getPersonTitle({ ...person, displayTitle: null }), [person]);

  // The derived text is not an override, so saving it back unchanged stores nothing.
  const normalize = useCallback(
    (title: string | null): string | null => {
      const trimmed = title?.trim() ?? "";
      return trimmed === "" || trimmed === derivedTitle ? null : trimmed;
    },
    [derivedTitle],
  );

  const { value, error, onChange, onBlur } = useAutosaveField<string | null>({
    tableName: PEOPLE_TABLE,
    rowId: person.id,
    field: PersonField.DisplayTitle,
    effectiveValue: person.displayTitle ?? derivedTitle,
    mode: AutosaveMode.Blur,
    normalize,
  });

  const onUseAutomaticHandler = useCallback(
    () =>
      enqueue({
        changes: [
          { op: ChangeOp.Update, tableName: PEOPLE_TABLE, rowId: person.id, field: PersonField.DisplayTitle, value: null },
        ],
      }),
    [enqueue, person.id],
  );

  return {
    inputId: getPersonInputId(person.id, TITLE_FIELD_ID_SUFFIX),
    value: value ?? "",
    error,
    hasOverride: normalize(person.displayTitle) !== null,
    onChange,
    onBlur,
    onUseAutomaticHandler,
  };
};
