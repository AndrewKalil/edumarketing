import { FileField, TextField } from "~components";
import { DOCUMENTS_TABLE, DocumentField } from "~services";

import { ATTACHMENT_PICKER_COPY } from "../AttachmentPicker.constants";
import type { NewAttachmentEditorProps } from "./NewAttachmentEditor.types";

// A document created in this draft: it needs a name and its PDF before it can be published.
export const NewAttachmentEditor = (props: NewAttachmentEditorProps) => {
  const { document } = props;
  const { id, name, fileMediaId } = document;

  return (
    <div className="flex flex-col gap-4">
      <TextField
        label={ATTACHMENT_PICKER_COPY.nameLabel}
        tableName={DOCUMENTS_TABLE}
        rowId={id}
        field={DocumentField.Name}
        effectiveValue={name}
        isRequired
      />
      <FileField
        label={ATTACHMENT_PICKER_COPY.fileLabel}
        tableName={DOCUMENTS_TABLE}
        rowId={id}
        field={DocumentField.FileMediaId}
        effectiveValue={fileMediaId}
        isRequired
      />
    </div>
  );
};
