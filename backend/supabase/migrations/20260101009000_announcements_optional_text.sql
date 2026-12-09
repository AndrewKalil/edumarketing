-- Ticket 55-announcement-posts. An announcement is a post: title and body are optional, but a post is never empty.

alter table announcements alter column title drop not null;
alter table announcements alter column body_md drop not null;
alter table announcements drop constraint announcements_title_check;
alter table announcements drop constraint announcements_body_md_check;
alter table announcements add constraint announcements_title_not_blank check (title is null or trim(title) <> '');
alter table announcements add constraint announcements_body_not_blank check (body_md is null or trim(body_md) <> '');
alter table announcements add constraint announcements_has_content
  check (title is not null or body_md is not null or image_media_id is not null);
