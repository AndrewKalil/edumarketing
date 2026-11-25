import { getPersonDisplayName, getPersonTitle } from "@edumarketing/domain";

import type { WebsitePreviewProps } from "./WebsitePreview.types";

export const useWebsitePreview = (props: WebsitePreviewProps) => {
  const { person } = props;
  return { name: getPersonDisplayName(person), title: getPersonTitle(person) };
};
