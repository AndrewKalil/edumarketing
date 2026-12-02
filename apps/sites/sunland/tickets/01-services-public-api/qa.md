# Sunland site 01 — QA checklist

- [ ] The built home page contains the school's name from the database
- [ ] A change published in the admin appears after a reload without a rebuild
- [ ] With the database stopped, a built page keeps its content and logs a warning
- [ ] A build with a missing school row fails with a clear message
- [ ] No file under `src/pages` or `src/components` imports the Supabase client
- [ ] Images load from Storage and offer 1200 and 2000 pixel variants
