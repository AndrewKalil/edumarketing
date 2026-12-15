# QA

- [ ] With the parent portal address set: "Parent Portal" shows in the top bar and opens the FACTS family portal in a new tab
- [ ] "Teacher Portal" shows after "Parent Portal" and opens the FACTS admin sign-in in a new tab
- [ ] On the staging site both links are present
- [ ] Clear only the teacher address in the admin and publish: only "Parent Portal" shows
- [ ] Clear both and publish: the top bar is exactly as before
- [ ] Order is Calendar, Parent resources, Parent Portal, Teacher Portal, phone
- [ ] At 390px with portals set: only the portal links show, each at least 44px tall, no sideways scroll
- [ ] At 390px with no portals set: the bar looks as before
- [ ] Keyboard focus ring is visible on both links
- [ ] `pnpm --filter sunland typecheck` and eslint pass with zero warnings
