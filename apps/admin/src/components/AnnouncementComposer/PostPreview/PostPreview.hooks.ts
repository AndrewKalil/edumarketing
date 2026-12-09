import { useCallback, useState } from "react";

import { PostPreviewView } from "./PostPreview.types";

export const usePostPreview = () => {
  const [view, setView] = useState(PostPreviewView.Feed);

  const onViewChangeHandler = useCallback((value: string | number) => {
    setView(value === PostPreviewView.Hero ? PostPreviewView.Hero : PostPreviewView.Feed);
  }, []);

  return { view, onViewChangeHandler };
};
