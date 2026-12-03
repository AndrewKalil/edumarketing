import { canEditDocumentType } from "@edumarketing/domain";
import type { DocumentType, Membership } from "@edumarketing/domain";

import { DOCUMENT_TYPE_ORDER, RETIRED_DOCUMENT_TYPES } from "~services";

// Types this person may create: all of them with the documents section, otherwise the ones tied to their sections.
export const getCreatableDocumentTypes = (membership: Membership): DocumentType[] =>
  DOCUMENT_TYPE_ORDER.filter(
    (type) => !RETIRED_DOCUMENT_TYPES.includes(type) && canEditDocumentType(membership, type),
  );
