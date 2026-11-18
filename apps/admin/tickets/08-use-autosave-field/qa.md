# Ticket 08 — QA checklist

- [ ] Typing in a title and tabbing away shows "Saving…" then "Saved"; "Review changes (1)" appears
- [ ] Tabbing through a field without changing it saves nothing
- [ ] A select/switch/date saves the moment it changes
- [ ] Dragging a row to a new position saves once when dropped; only changed positions are sent
- [ ] Leaving a required field empty is allowed (autosaves) and is reported at publish, not now
- [ ] Turning the network off: status shows Offline; edits continue; turning it on syncs them in order
- [ ] Reloading the page while offline and coming back replays queued edits
- [ ] While another person holds the lock, a field reverts and the lock banner explains why
- [ ] An invalid date shows an inline error and nothing is sent
- [ ] Two fast edits to the same field end with the last value live in the draft
- [ ] Three failed retries shows "Couldn't save. Retry" and Retry works
- [ ] Creating a row and editing it immediately saves both, create first (check `seq` order in `draft_changes`)
- [ ] Clearing a text field that was already empty on the server sends nothing
- [ ] An edit queued offline is discarded (with a notice) if the draft was published before reconnecting
- [ ] A school admin never sees another person's pending changes in their own overlay or "Review changes (N)" count
- [ ] No Save button exists on any autosaved screen
- [ ] The live site is unchanged after any number of autosaves (public site and `public_api`)
