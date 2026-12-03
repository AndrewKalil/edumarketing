-- Ticket 51-school-bank-columns. Free text, so a [placeholder] works until the school confirms.
alter table school_profiles
  add column bank_name text,
  add column bank_account_number text;
