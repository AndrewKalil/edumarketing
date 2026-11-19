export const DOCUMENTS_TABLE = "documents";

export const DOCUMENTS_QUERY_KEYS = {
  all: ["content", "documents"],
  list: (schoolId: string) => ["content", "documents", "list", schoolId],
};

export enum DocumentField {
  Name = "name",
  FileMediaId = "file_media_id",
}
