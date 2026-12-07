import { Button } from "antd";
import { Link } from "react-router-dom";

import { CardSection } from "~components";
import { SchoolRoutePath } from "~constants";

import { SUCCESS_COPY, SUCCESS_NEXT_STEPS } from "./Success.constants";
import type { SuccessProps } from "./Success.types";

// After the draft is created: where to review it and what to fill in next.
export const Success = (props: SuccessProps) => {
  const { label } = props;

  return (
    <div className="flex max-w-3xl flex-col gap-4">
      <CardSection title={SUCCESS_COPY.title(label)} description={SUCCESS_COPY.description}>
        <div>
          <Link to={`../${SchoolRoutePath.Review}`}>
            <Button type="primary">{SUCCESS_COPY.review}</Button>
          </Link>
        </div>
      </CardSection>
      <CardSection title={SUCCESS_COPY.nextSteps}>
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {SUCCESS_NEXT_STEPS.map((step) => (
            <li key={step.path}>
              <Link to={`../${step.path}`}>{step.label}</Link>
            </li>
          ))}
        </ul>
      </CardSection>
    </div>
  );
};
