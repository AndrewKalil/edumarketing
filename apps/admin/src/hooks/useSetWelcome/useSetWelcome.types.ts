// The announcement that is the home welcome right now.
export interface WelcomeAnnouncementRef {
  id: string;
  title: string;
}

export interface SetWelcomeOptions {
  announcementId: string;
  isWelcome: boolean;
  // Cleared in the same draft change when another announcement takes over.
  current: WelcomeAnnouncementRef | null;
}
