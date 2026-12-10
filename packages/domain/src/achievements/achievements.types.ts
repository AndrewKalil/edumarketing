export enum AchievementKind {
  Academic = "academic",
  Athletics = "athletics",
}

export interface Achievement {
  id: string;
  schoolId: string;
  yearLabel: string;
  title: string;
  description: string | null;
  imageMediaId: string | null;
  isFeatured: boolean;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}

// What the public view returns for an achievement.
export interface PublicAchievement {
  id: string;
  yearLabel: string;
  title: string;
  description: string | null;
  isFeatured: boolean;
  sortOrder: number;
  imagePath: string | null;
  imageAlt: string | null;
  imagePosition: string | null;
}

// What the public view returns for an athletics honour.
export interface PublicHonourSource {
  id: string;
  yearLabel: string;
  title: string;
  description: string | null;
  isFeatured: boolean;
  sortOrder: number;
  imagePath: string | null;
  imageAlt: string | null;
  imagePosition: string | null;
}

// One row of the merged public ledger.
export interface AchievementFeedItem {
  id: string;
  kind: AchievementKind;
  yearLabel: string;
  title: string;
  description: string | null;
  isFeatured: boolean;
  sortOrder: number;
  imagePath: string | null;
  imageAlt: string | null;
  imagePosition: string | null;
}

// What grouping reads from an item.
export interface YearLabelSource {
  yearLabel: string;
}

export interface YearLabelGroup<TItem extends YearLabelSource> {
  yearLabel: string;
  items: TItem[];
}
