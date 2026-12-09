-- Ticket 56-announcement-subtitle-welcome. Optional larger line under an announcement's headline.

alter table announcements add column subtitle text;
alter table announcements add constraint announcements_subtitle_not_blank
  check (subtitle is null or trim(subtitle) <> '');
