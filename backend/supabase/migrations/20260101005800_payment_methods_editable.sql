-- Ticket 49-payment-methods. Register payment methods with the draft engine.

insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive) values
  ('payment_methods', 'section', 'admissions', 'id', false, true);
