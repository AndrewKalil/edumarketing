import { Button } from "antd";

import { useReviewChangesButton } from "./ReviewChangesButton.hooks";

// No Save button exists anywhere: autosave writes the draft, this just opens the review screen.
export const ReviewChangesButton = () => {
  const { pendingCount, onClickHandler } = useReviewChangesButton();

  if (pendingCount === 0) return null;

  return (
    <Button type="primary" onClick={onClickHandler}>
      {`Review changes (${pendingCount})`}
    </Button>
  );
};
