import { canEditDocumentType } from "@edumarketing/domain";
import type { DocumentType, Membership } from "@edumarketing/domain";

import { DOCUMENT_TYPE_ORDER } from "~services";

// Types this person may create: all of them with the documents section, otherwise the ones tied to their sections.
export const getCreatableDocumentTypes = (membership: Membership): DocumentType[] =>
  DOCUMENT_TYPE_ORDER.filter((type) => canEditDocumentType(membership, type));
