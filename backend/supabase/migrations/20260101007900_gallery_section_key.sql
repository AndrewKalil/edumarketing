-- Ticket 54-gallery. New section for gallery photos and categories.
-- Own file: a new enum value cannot be used in the same transaction.
alter type section_key add value if not exists 'gallery';
