-- A card for more than one person, such as two founders: the name holds all the names and the role reads in the plural.
alter table people add column is_plural boolean not null default false;
