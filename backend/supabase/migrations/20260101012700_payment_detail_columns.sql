-- Ticket 71-payment-detail-columns. Free text, so a [placeholder] works until the school confirms.
alter table school_profiles
  add column bank_code text,
  add column bank_branch text,
  add column bank_branch_code text,
  add column bank_account_name text,
  add column business_office_hours text,
  add column business_office_email text;
