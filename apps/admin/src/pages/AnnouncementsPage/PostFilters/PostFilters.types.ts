import type { AnnouncementFilter } from "../AnnouncementsPage.constants";

export interface PostFilterOption {
  value: AnnouncementFilter;
  label: string;
}

export interface PostFiltersProps {
  options: PostFilterOption[];
  value: AnnouncementFilter;
  onChange: (value: AnnouncementFilter) => void;
}

export interface PostFilterChipProps {
  option: PostFilterOption;
  isSelected: boolean;
  onChange: (value: AnnouncementFilter) => void;
}
