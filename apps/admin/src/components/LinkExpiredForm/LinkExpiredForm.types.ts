export interface LinkExpiredFormValues {
  email: string;
}

export interface LinkExpiredFormProps {
  initialEmail?: string;
  onMagicLinkSent: (email: string) => void;
}
