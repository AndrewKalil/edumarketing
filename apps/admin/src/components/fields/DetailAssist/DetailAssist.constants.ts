export const DETAIL_ASSIST_COPY = {
  suggestion: (detail: string, value: string) => `Link ${detail}: ${value} · press Tab`,
  preview: (text: string) => `Shows as: ${text}`,
};

export enum DetailAssistKey {
  Tab = "Tab",
  Escape = "Escape",
}
