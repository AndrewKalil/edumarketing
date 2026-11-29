-- Ticket 14-about. Read policies, audit and activity for the about tables.

select apply_content_policies('about_reasons', 'about');
select apply_content_policies('history_items', 'about');
select apply_content_policies('principles', 'about');
