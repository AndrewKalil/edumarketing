-- The school's founders and ministry team are staff who are not part of the divisions chart. Their own roles let the
-- About page list them in a section of their own. Roles are stored neutral; the wording comes from packages/domain.
-- New enum values cannot be used in the same transaction, so this file only adds them.

alter type person_role add value if not exists 'founder';
alter type person_role add value if not exists 'spiritual_advisor';
alter type person_role add value if not exists 'operations_manager';
