export interface ContactDetailsProps {
  address: string | null;
  phone: string | null;
  email: string | null;
  officeHours: string | null;
  facebookUrl: string | null;
}

export interface ContactDetailRow {
  label: string;
  value: string;
  href?: string;
}
