import { useCallback, useMemo, useState } from "react";
import { getApprovedColours, isApprovedBrand } from "@edumarketing/domain";
import type { ThemeAdjustment, ThemeProblem } from "@edumarketing/domain";

import { useIsReadOnly } from "~hooks";
import { useDraftStatus } from "~providers";
import type { BrandColours } from "~services";

import { resolveColours, toBrandChanges, toSavedColours } from "./BrandColoursCard.utils";
import type { BrandColoursCardProps } from "./BrandColoursCard.types";

// A colour is previewed while it is being picked and recorded (all three columns at once) when the picker closes.
export const useBrandColoursCard = (props: BrandColoursCardProps) => {
  const { branding } = props;
  const { schoolId, brandPrimary, brandAccent, themeOverrides } = branding;
  const { enqueue } = useDraftStatus();
  const isReadOnly = useIsReadOnly();

  const [picked, setPicked] = useState<BrandColours | null>(null);
  const [savedAdjustments, setSavedAdjustments] = useState<ThemeAdjustment[]>([]);
  const [savedProblems, setSavedProblems] = useState<ThemeProblem[]>([]);

  const saved = useMemo(() => ({ primary: brandPrimary, accent: brandAccent }), [brandPrimary, brandAccent]);
  const shown = picked ?? saved;
  const theme = useMemo(() => resolveColours(shown, themeOverrides), [shown, themeOverrides]);

  const onCommitColoursHandler = useCallback(
    (colours: BrandColours) => {
      const result = resolveColours(colours, themeOverrides);
      setPicked(null);
      setSavedProblems(result.problems);
      if (result.problems.length > 0) return;
      setSavedAdjustments(result.adjustments);
      enqueue({
        changes: toBrandChanges({ schoolId, colours: toSavedColours(colours, result), tokens: result.tokens }),
        isBatch: true,
      });
    },
    [schoolId, themeOverrides, enqueue],
  );

  const onPickPrimaryHandler = useCallback((primary: string) => setPicked({ ...shown, primary }), [shown]);
  const onPickAccentHandler = useCallback((accent: string) => setPicked({ ...shown, accent }), [shown]);

  const onPickerCloseHandler = useCallback(() => {
    if (picked) onCommitColoursHandler(picked);
  }, [picked, onCommitColoursHandler]);

  const onRemoveAccentHandler = useCallback(
    () => onCommitColoursHandler({ ...saved, accent: null }),
    [saved, onCommitColoursHandler],
  );

  const approved = useMemo(() => getApprovedColours(themeOverrides), [themeOverrides]);
  const onResetHandler = useCallback(() => {
    if (approved) onCommitColoursHandler(approved);
  }, [approved, onCommitColoursHandler]);

  return {
    shown,
    tokens: theme.tokens,
    adjustments: picked ? theme.adjustments : savedAdjustments,
    problems: picked ? theme.problems : savedProblems,
    isReadOnly,
    canReset: approved !== null && !isApprovedBrand({ ...saved, overrides: themeOverrides }),
    onPickPrimaryHandler,
    onPickAccentHandler,
    onPickerCloseHandler,
    onRemoveAccentHandler,
    onResetHandler,
  };
};
