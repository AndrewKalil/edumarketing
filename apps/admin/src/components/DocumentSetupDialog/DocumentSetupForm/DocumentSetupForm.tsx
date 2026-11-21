import { Alert, Button, Spin } from "antd";

import { DocumentUploadStatus } from "~constants";
import { DOCUMENTS_TABLE, DocumentField } from "~services";

import { SelectField, TextAreaField, TextField } from "../../fields";
import { FileField } from "../../FileField";
import { DESCRIPTION_ROWS, DOCUMENT_SETUP_FORM_COPY } from "./DocumentSetupForm.constants";
import { useDocumentSetupForm } from "./DocumentSetupForm.hooks";
import type { DocumentSetupFormProps } from "./DocumentSetupForm.types";

// The details of one document. Every field autosaves into my draft; a missing detail shows a quiet message under it.
export const DocumentSetupForm = (props: DocumentSetupFormProps) => {
  const { document, upload } = props;
  const { id, name, type, grade, schoolYearId, description, fileMediaId } = document;
  const { onRetryUploadHandler, typeOptions, gradeOptions, yearOptions, isBookList, typeMessage, gradeMessage } =
    useDocumentSetupForm(props);
  const isUploading = upload?.status === DocumentUploadStatus.Uploading;
  const hasUploadFailed = upload?.status === DocumentUploadStatus.Failed;

  return (
    <div className="flex flex-col gap-5">
      {isUploading && (
        <div className="flex items-center gap-2 text-sm text-[color:var(--color-muted)]">
          <Spin size="small" />
          <span>{DOCUMENT_SETUP_FORM_COPY.uploading}</span>
        </div>
      )}
      {hasUploadFailed && (
        <Alert
          type="error"
          showIcon
          title={upload.errorMessage}
          action={
            <Button size="small" onClick={onRetryUploadHandler}>
              {DOCUMENT_SETUP_FORM_COPY.retry}
            </Button>
          }
        />
      )}
      {!isUploading && (
        <FileField
          label={DOCUMENT_SETUP_FORM_COPY.fileLabel}
          tableName={DOCUMENTS_TABLE}
          rowId={id}
          field={DocumentField.FileMediaId}
          effectiveValue={fileMediaId || null}
          isRequired
        />
      )}
      <TextField
        label={DOCUMENT_SETUP_FORM_COPY.nameLabel}
        tableName={DOCUMENTS_TABLE}
        rowId={id}
        field={DocumentField.Name}
        effectiveValue={name}
        isRequired
      />
      <div className="flex flex-col gap-1">
        <SelectField<string>
          label={DOCUMENT_SETUP_FORM_COPY.typeLabel}
          tableName={DOCUMENTS_TABLE}
          rowId={id}
          field={DocumentField.Type}
          effectiveValue={type}
          options={typeOptions}
          placeholder={DOCUMENT_SETUP_FORM_COPY.typePlaceholder}
          isRequired
        />
        {typeMessage !== null && <span className="text-sm text-[color:var(--color-warning)]">{typeMessage}</span>}
      </div>
      {isBookList && (
        <div className="flex flex-col gap-1">
          <SelectField<string>
            label={DOCUMENT_SETUP_FORM_COPY.gradeLabel}
            tableName={DOCUMENTS_TABLE}
            rowId={id}
            field={DocumentField.Grade}
            effectiveValue={grade}
            options={gradeOptions}
            placeholder={DOCUMENT_SETUP_FORM_COPY.gradePlaceholder}
            isRequired
          />
          {gradeMessage !== null && <span className="text-sm text-[color:var(--color-warning)]">{gradeMessage}</span>}
        </div>
      )}
      <SelectField<string>
        label={DOCUMENT_SETUP_FORM_COPY.yearLabel}
        tableName={DOCUMENTS_TABLE}
        rowId={id}
        field={DocumentField.SchoolYearId}
        effectiveValue={schoolYearId}
        options={yearOptions}
        placeholder={DOCUMENT_SETUP_FORM_COPY.yearPlaceholder}
      />
      <TextAreaField
        label={DOCUMENT_SETUP_FORM_COPY.descriptionLabel}
        tableName={DOCUMENTS_TABLE}
        rowId={id}
        field={DocumentField.Description}
        effectiveValue={description}
        placeholder={DOCUMENT_SETUP_FORM_COPY.descriptionPlaceholder}
        rows={DESCRIPTION_ROWS}
      />
    </div>
  );
};
