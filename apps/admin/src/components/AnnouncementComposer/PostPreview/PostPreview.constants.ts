import { PostPreviewView } from "./PostPreview.types";

export const POST_PREVIEW_COPY = {
  title: "As families will see it",
  toggleLabel: "Preview layout",
};

export const POST_PREVIEW_VIEW_OPTIONS = [
  { value: PostPreviewView.Feed, label: "Feed" },
  { value: PostPreviewView.Hero, label: "Home hero" },
];

export const POST_PREVIEW_WELCOME_OPTION = { value: PostPreviewView.Welcome, label: "Home welcome" };
