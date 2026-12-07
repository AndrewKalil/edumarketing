export interface DomainCardProps {
  hostname: string | null;
  onSave: (hostname: string) => Promise<void>;
}
