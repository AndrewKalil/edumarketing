import { Spin } from "antd";

import type { PageLoaderProps } from "./PageLoader.types";

// A page's loading state: the spinner sits in the middle of the content area, horizontally and vertically.
export const PageLoader = (props: PageLoaderProps) => {
  const { label } = props;

  return (
    <div className="flex min-h-[calc(100dvh-var(--topbar-height)-8rem)] items-center justify-center">
      <Spin aria-label={label} />
    </div>
  );
};
