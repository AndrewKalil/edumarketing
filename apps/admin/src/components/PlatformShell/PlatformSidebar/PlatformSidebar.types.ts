export interface PlatformSidebarProps {
  // Called after a link is chosen; the mobile drawer uses it to close itself.
  onNavigate?: () => void;
}
