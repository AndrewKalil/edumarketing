import { Button } from "antd";

import { useIsReadOnly } from "~hooks";

import { SelectField } from "../fields";
import { DOCUMENT_PICKER_COPY } from "./DocumentPicker.constants";
import { useDocumentPicker } from "./DocumentPicker.hooks";
import { NewDocumentEditor } from "./NewDocumentEditor";
import type { DocumentPickerProps } from "./DocumentPicker.types";

// Pick an existing document or upload a new one of the configured type, for any row that links to a document.
export const DocumentPicker = (props: DocumentPickerProps) => {
  const { label, tableName, rowId, field, effectiveValue } = props;
  const { documentOptions, newDocument, canUpload, onUploadNewHandler, onRemoveHandler } = useDocumentPicker(props);
  const isReadOnly = useIsReadOnly();

  return (
    <div className="flex flex-col gap-3">
      <SelectField<string>
        label={label}
        tableName={tableName}
        rowId={rowId}
        field={field}
        effectiveValue={effectiveValue}
        options={documentOptions}
        placeholder={DOCUMENT_PICKER_COPY.placeholder}
      />
      {!isReadOnly && (
        <div className="flex flex-wrap gap-2">
          {canUpload && <Button onClick={onUploadNewHandler}>{DOCUMENT_PICKER_COPY.uploadNew}</Button>}
          {effectiveValue !== null && <Button onClick={onRemoveHandler}>{DOCUMENT_PICKER_COPY.remove}</Button>}
        </div>
      )}
      {newDocument !== null && <NewDocumentEditor document={newDocument} />}
    </div>
  );
};
