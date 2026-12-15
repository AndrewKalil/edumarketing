export interface MovePhotoOptions {
  id: string;
  // -1 moves the photo up, 1 moves it down.
  direction: number;
}

export interface PhotoOrderCardProps {
  id: string;
  file: File;
  isFirst: boolean;
  isLast: boolean;
  onMove: (options: MovePhotoOptions) => void;
}
