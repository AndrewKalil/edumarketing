import { Empty, Spin } from "antd";

import { TERMS_PAGE_COPY } from "../TermsPage.constants";
import type { TermsPlaceholderProps } from "./TermsPlaceholder.types";

// Shown while term dates load, or when the school has no school year yet.
export const TermsPlaceholder = (props: TermsPlaceholderProps) => {
  const { isLoading } = props;

  return (
    <>
      {isLoading && <Spin aria-label={TERMS_PAGE_COPY.loading} />}
      {!isLoading && <Empty description={TERMS_PAGE_COPY.noYears} />}
    </>
  );
};
