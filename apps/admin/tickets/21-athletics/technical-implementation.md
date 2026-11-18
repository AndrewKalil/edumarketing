# Ticket 21 — Technical implementation

Tables `teams` (`name` [blur], `groups_text` [blur], `coach_person_id`/`coach_name` [confirm batch], `image_media_id` [confirm]) and `honours` (`year_label` [blur], `title` [blur], `team_id` [change]). Reorder on drop for both lists.

`CoachPicker`: options from staff people (overlay), selecting a person records `coach_person_id = id` and `coach_name = null` in one `record_changes`; typing a name does the reverse. Panel layout switches at 960px (antd `Drawer` on desktop? use a side `Card` region; full-screen route on mobile).

## Tests
Coach selection clears the other field; honours inline editing autosaves; reorder; decorative default; empty states for each card; section-editor (coach) can edit both cards but not People; axe; 390px.
