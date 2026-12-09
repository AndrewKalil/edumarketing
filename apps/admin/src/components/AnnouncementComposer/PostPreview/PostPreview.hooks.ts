import { useCallback, useMemo, useState } from "react";

import { POST_PREVIEW_VIEW_OPTIONS, POST_PREVIEW_WELCOME_OPTION } from "./PostPreview.constants";
import { PostPreviewView } from "./PostPreview.types";

// The Home welcome view is offered only while the post is the welcome announcement.
export const usePostPreview = (options: { isWelcome: boolean }) => {
  const { isWelcome } = options;
  const [selectedView, setSelectedView] = useState(PostPreviewView.Feed);
  const view = selectedView === PostPreviewView.Welcome && !isWelcome ? PostPreviewView.Feed : selectedView;
  const viewOptions = useMemo(
    () => (isWelcome ? [...POST_PREVIEW_VIEW_OPTIONS, POST_PREVIEW_WELCOME_OPTION] : POST_PREVIEW_VIEW_OPTIONS),
    [isWelcome],
  );

  const onViewChangeHandler = useCallback((value: string | number) => {
    setSelectedView(Object.values(PostPreviewView).find((candidate) => candidate === value) ?? PostPreviewView.Feed);
  }, []);

  return { view, viewOptions, onViewChangeHandler };
};
