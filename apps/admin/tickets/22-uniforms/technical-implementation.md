# Ticket 22 — Technical implementation

Tables `uniform_groups` (`label` [blur], `rules_md` [blur]) and `uniform_options` (`caption` [blur], `image_media_id` [confirm via ImageField with `aspectRatio` 3:5], `group_id` fixed). Creating an option records `create` with `group_id`; reordering options is a batch within the group. Removing an option is `delete` (child row, no archive); removing a group is `archive` (then admin-only `delete`).

`UniformOptionTile` renders the thumbnail with the description as `alt`; the "Add option" tile is a button with an accessible name.

## Tests
Add/reorder/remove options; caption required reported at publish; image requires description; group archive/restore; empty state; links to Page text; axe; 390px (grid collapses to 2 per row).
