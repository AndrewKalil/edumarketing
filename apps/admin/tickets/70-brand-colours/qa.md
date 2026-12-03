# QA checklist

- [ ] School admins see the Brand colours card; other roles cannot open Settings
- [ ] Choosing a new primary updates the preview at once and leaves the rest of the admin unchanged
- [ ] Choosing `#4FA3E0` shows the darkened value and the explanation
- [ ] Clearing the accent gives a derived accent
- [ ] Review shows a readable colour change with no raw JSON
- [ ] Undoing the colour change in Review restores colours and preview together
- [ ] After publishing, the admin recolours without a reload and the website shows the new colours after a reload
- [ ] Reset to approved colours brings back the exact approved palette in both apps after publishing
- [ ] Reset is hidden when the approved colours are already in use or the school has none
- [ ] The card works at 390px wide
