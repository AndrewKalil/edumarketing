import type { NewHonourValues } from "../HonourDialog.types";

export interface NewHonourFormProps {
  suggestions: string[];
  onCreate: (values: NewHonourValues) => void;
}
