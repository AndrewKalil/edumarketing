-- The chair of the school's board is part of the ministry team listed on the About page. Stored neutral; the wording
-- ("Chairwoman" / "Chairman") comes from packages/domain. Only adds the value: a new enum value cannot be used in the
-- same transaction.

alter type person_role add value if not exists 'chairperson';
