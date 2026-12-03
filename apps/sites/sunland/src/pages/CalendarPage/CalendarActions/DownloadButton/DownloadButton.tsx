import { Printer } from "lucide-react";

import { PDF_COPY } from "~constants/copy/calendar";

import type { DownloadButtonProps } from "./DownloadButton.types";

export const DownloadButton = (props: DownloadButtonProps) => {
  const { className, isBusy, onClick } = props;

  return (
    <button aria-busy={isBusy} className={className} disabled={isBusy} onClick={onClick} type="button">
      <Printer aria-hidden="true" size={18} />
      {isBusy ? PDF_COPY.busy : PDF_COPY.button}
    </button>
  );
};
