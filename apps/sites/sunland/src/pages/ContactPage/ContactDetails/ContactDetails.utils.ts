import { CONTACT_COPY } from "~constants/copy/contact";

import type { ContactDetailRow, ContactDetailsProps } from "./ContactDetails.types";

const PHONE_HREF_PREFIX = "tel:";
const EMAIL_HREF_PREFIX = "mailto:";
const NON_DIALLABLE = /[^\d+]/g;

// Only the details the school has saved become rows (design system 6.2).
export const getContactDetailRows = (details: ContactDetailsProps): ContactDetailRow[] => {
  const { address, phone, email, officeHours, facebookUrl } = details;
  const { labels, facebookLink } = CONTACT_COPY;
  const rows: Array<ContactDetailRow | null> = [
    address ? { label: labels.address, value: address } : null,
    phone ? { label: labels.phone, value: phone, href: `${PHONE_HREF_PREFIX}${phone.replace(NON_DIALLABLE, "")}` } : null,
    email ? { label: labels.email, value: email, href: `${EMAIL_HREF_PREFIX}${email}` } : null,
    officeHours ? { label: labels.hours, value: officeHours } : null,
    facebookUrl ? { label: labels.facebook, value: facebookLink, href: facebookUrl } : null,
  ];
  return rows.filter((row): row is ContactDetailRow => row !== null);
};
