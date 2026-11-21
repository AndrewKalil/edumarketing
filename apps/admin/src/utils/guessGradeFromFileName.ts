import { DOCUMENT_GRADES } from "~services";

const PRE_K_PATTERN = /\bpre[\s_-]?k(?:inder(?:garten)?)?\b/i;
const GRADE_PATTERN = /\b(?:grade|gr|g)[\s_-]?(\d{1,2})\b/gi;
const MIN_GRADE_NUMBER = 1;
const MAX_GRADE_NUMBER = 12;
const EXTENSION_PATTERN = /\.[^.]+$/;
const UNDERSCORE_PATTERN = /_/g;

// "Grade 4 books.pdf" -> "Grade 4", "G4" -> "Grade 4", "pre-k" -> "Pre-K". Null when unsure ("Year 7", two different grades).
export const guessGradeFromFileName = (fileName: string): string | null => {
  // Underscores count as word characters in a regex, so treat them as spaces first ("book_list_gr_12").
  const baseName = fileName.replace(EXTENSION_PATTERN, "").replace(UNDERSCORE_PATTERN, " ");
  const matches = new Set<string>();
  if (PRE_K_PATTERN.test(baseName)) matches.add(DOCUMENT_GRADES[0]);
  Array.from(baseName.matchAll(GRADE_PATTERN)).forEach((match) => {
    const gradeNumber = Number(match[1]);
    if (gradeNumber >= MIN_GRADE_NUMBER && gradeNumber <= MAX_GRADE_NUMBER) matches.add(`Grade ${gradeNumber}`);
  });
  if (matches.size !== 1) return null;
  const [grade] = Array.from(matches);
  return DOCUMENT_GRADES.includes(grade) ? grade : null;
};
