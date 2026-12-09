import type { PostPhoto } from "../PostCard.types";

export interface PostCardMediaProps {
  photo: PostPhoto | null;
  linkUrl: string | null;
  hasDocument: boolean;
  documentName: string | null;
}
