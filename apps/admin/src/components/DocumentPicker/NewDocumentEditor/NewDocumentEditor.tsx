import { DOCUMENTS_TABLE, DocumentField } from "~services";

import { TextField } from "../../fields";
import { FileField } from "../../FileField";
import { DOCUMENT_PICKER_COPY } from "../DocumentPicker.constants";
import type { NewDocumentEditorProps } from "../DocumentPicker.types";

// A document created in this draft: it needs a name and its PDF before it can be published.
export const NewDocumentEditor = (props: NewDocumentEditorProps) => {
  const { document } = props;
  const { id, name, fileMediaId } = document;

  return (
    <div className="flex flex-col gap-4">
      <TextField
        label={DOCUMENT_PICKER_COPY.nameLabel}
        tableName={DOCUMENTS_TABLE}
        rowId={id}
        field={DocumentField.Name}
        effectiveValue={name}
        isRequired
      />
      <FileField
        label={DOCUMENT_PICKER_COPY.fileLabel}
        tableName={DOCUMENTS_TABLE}
        rowId={id}
        field={DocumentField.FileMediaId}
        effectiveValue={fileMediaId}
        isRequired
      />
    </div>
  );
};
