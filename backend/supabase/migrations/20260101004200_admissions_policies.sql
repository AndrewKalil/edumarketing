-- Ticket 12-admissions. Read policies, audit and activity for the admissions tables.

select apply_content_policies('admission_steps', 'admissions');
select apply_content_policies('admission_dates', 'admissions');
select apply_content_policies('fees', 'admissions');
select apply_content_policies('required_documents', 'admissions');
