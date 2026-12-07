import { Result, Spin } from "antd";

import { SCHOOL_DETAIL_COPY } from "../SchoolDetailPage.constants";
import type { SchoolDetailStateProps } from "./SchoolDetailState.types";

// Shown instead of the school while it loads or when loading failed.
export const SchoolDetailState = (props: SchoolDetailStateProps) => {
  const { isError } = props;

  return isError ? (
    <Result status="error" title={SCHOOL_DETAIL_COPY.loadFailed} />
  ) : (
    <Spin aria-label={SCHOOL_DETAIL_COPY.loading} />
  );
};
