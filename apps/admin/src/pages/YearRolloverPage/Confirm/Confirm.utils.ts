import { CONFIRM_COPY } from "./Confirm.constants";
import type { ConfirmProps } from "./Confirm.types";

// One plain line per change that will be recorded.
export const toConfirmLines = (props: ConfirmProps): string[] => {
  const { values, preview } = props;
  const lines = [CONFIRM_COPY.year(values.label, `${values.startsOn} to ${values.endsOn}`)];
  lines.push(values.makeCurrent ? CONFIRM_COPY.makeCurrent : CONFIRM_COPY.keepCurrent);
  if (values.archiveStudents && preview) lines.push(CONFIRM_COPY.students(preview.students));
  if (values.archiveBookLists && preview) lines.push(CONFIRM_COPY.bookLists(preview.bookLists));
  if (values.copyTerms && preview) lines.push(CONFIRM_COPY.terms(preview.terms));
  if (preview && preview.galleryKeep + preview.galleryEvergreen + preview.galleryLeftBehind > 0) {
    lines.push(CONFIRM_COPY.gallery({
      kept: preview.galleryKeep,
      evergreen: preview.galleryEvergreen,
      leftBehind: preview.galleryLeftBehind,
    }));
  }
  if (values.themeText.trim() !== "") lines.push(CONFIRM_COPY.theme(values.themeText.trim()));
  return lines;
};
