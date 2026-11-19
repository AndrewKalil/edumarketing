import { Alert } from "antd";

import { SummaryLink } from "./SummaryLink";
import { getSummaryTitle } from "./ValidationSummary.utils";
import type { ValidationSummaryProps } from "./ValidationSummary.types";

// Everything that blocks publishing, in one card with a link to each offending change (design system §8.5).
export const ValidationSummary = (props: ValidationSummaryProps) => {
  const { items, onGoToChange } = props;

  return (
    <Alert
      type="error"
      showIcon
      role="alert"
      title={getSummaryTitle(items.length)}
      description={
        <ul className="m-0 pl-5">
          {items.map((item) => (
            <li key={item.id}>
              <SummaryLink item={item} onGoToChange={onGoToChange} />
            </li>
          ))}
        </ul>
      }
    />
  );
};
