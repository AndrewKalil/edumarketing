export interface LoginFormValues {
  email: string;
  password: string;
}

export interface LoginFormProps {
  initialEmail?: string;
  onSuccess?: () => void;
  onMagicLinkSent: (email: string) => void;
}
