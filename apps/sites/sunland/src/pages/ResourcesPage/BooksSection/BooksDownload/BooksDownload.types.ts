export interface BooksDownloadProps {
  isBusy: boolean;
  hasFailed: boolean;
  onDownload: () => void;
}
