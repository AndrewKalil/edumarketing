export interface StorageUsage {
  bytesUsed: number;
  bytesLimit: number;
}

export interface CurrentSchoolYear {
  id: string;
  label: string;
  endsOn: string;
}

export interface PlatformSchoolOverview {
  id: string;
  name: string;
  plan: string;
  isActive: boolean;
  // Null when the storage call failed for this school: the card shows "Unknown".
  storage: StorageUsage | null;
}
