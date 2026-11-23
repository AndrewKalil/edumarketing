import type { UniformGroup, UniformOption } from "~services";

export interface NormalizeUniformGroupInput extends Partial<UniformGroup> {
  id: string;
}

export interface NormalizeUniformOptionInput extends Partial<UniformOption> {
  id: string;
}

export interface SortOrdered {
  sortOrder: number;
}

export interface UniformOptionIssueCounts {
  missingPhotoCount: number;
  missingDescriptionCount: number;
  attentionCount: number;
}

export interface UniformOptionIssues extends UniformOptionIssueCounts {
  imageUrls: string[];
}
