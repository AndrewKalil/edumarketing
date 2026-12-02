import type { School } from "~services";

import type { ContactLine } from "./Footer.types";

// Only the details the school has saved, so the address block has no gaps.
export const getContactLines = (school: School): ContactLine[] => {
  const { address, phone, email } = school;
  const lines: (ContactLine | null)[] = [
    address ? { id: "address", text: address } : null,
    phone ? { id: "phone", text: phone, href: `tel:${phone}` } : null,
    email ? { id: "email", text: email, href: `mailto:${email}` } : null,
  ];
  return lines.filter((line): line is ContactLine => line !== null);
};
