# Technical implementation

## Capture
- Claude drives Chrome on the owner's PC (Claude in Chrome) against the staging admin. The owner types each demo account's password.
- Sign in as the demo account that matches the guide's audience: admin for manage-school and publish guides, editor for "Send your changes for approval", coach for nothing extra unless a screen differs.
- Window 1280×800. Close other tabs and toasts before each shot.
- Platform guide: shoot only the Create school form. Do not shoot the Schools list, which shows real schools.

## Save
1. Capture the Chrome page area to PNG in the session scratchpad (PowerShell `System.Drawing`).
2. Convert to WebP, quality 80, 1280 wide: `npx sharp-cli`.
3. Save as `apps/admin/public/help/<guide-id>-<step>.webp`. Files in `public/` load only when a guide opens.

## Wire up
In `apps/admin/src/pages/HelpPage/guides/*.constants.ts`, add to the matching step:
```ts
image: { src: "/help/post-announcement-1.webp", alt: "The Announcements list with the plus button at the top right" },
```

## Limits
At most 1 image per step and 3 per guide. Each file 150 KB or less. Folder under 6 MB.

## Commits
At most 15 files each: one commit per topic.
