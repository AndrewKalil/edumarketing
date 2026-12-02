-- Ticket 45-admissions-year. The year admissions are open for, shown in website titles.
alter table school_profiles
  add column admissions_year_label text
  check (admissions_year_label is null or char_length(admissions_year_label) between 1 and 20);
