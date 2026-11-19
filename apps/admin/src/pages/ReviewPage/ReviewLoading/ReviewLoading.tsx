import { Spin } from "antd";

import { REVIEW_LOADING_COPY } from "./ReviewLoading.constants";

export const ReviewLoading = () => <Spin aria-label={REVIEW_LOADING_COPY} />;
