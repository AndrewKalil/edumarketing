export interface SidebarContentProps {
  onNavigate?: () => void;
  // Present only inside the mobile drawer.
  onClose?: () => void;
  className?: string;
}
