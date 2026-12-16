# Technical implementation

## 1. Route and navigation
- `src/constants/routes.ts`: `SchoolRoutePath.Help = "help"`, `SchoolRoutePath.HelpGuide = "help/:guideId"`, `export const HELP_GUIDE_ID_PARAM = "guideId";`
- `src/constants/navigation.ts`: `[NavigationScreen.Help]: { path: SchoolRoutePath.Help, icon: LifeBuoy }`
- `src/routes/AppRoutes/AppRoutes.tsx`: lazy `HelpPage` and `HelpGuidePage`, two routes inside `SchoolRoute`, no `RequireScreen`.
- `UserMenu.constants.ts`: `UserMenuKey.Help`, copy `help: "Help"`. `UserMenu.hooks.ts`: Help navigates to `SchoolRoutePath.Help`; menu order Profile, Help, Sign out.

## 2. Files
```
src/hooks/useMemberAccess/        moved from ProfilePage/AccessCard/AccessCard.hooks.ts
src/pages/HelpPage/
  HelpPage.tsx  .types.ts  .constants.ts  .utils.ts  .hooks.ts  index.ts
  guides/       gettingStarted / content / publishing / manageSchool / platform .constants.ts, index.ts
  YourAccessCard/
  HelpTopicGroup/
src/pages/HelpGuidePage/
  HelpGuidePage.tsx  .constants.ts  .hooks.ts  index.ts
  HelpGuideStep/
```
`AccessCard` uses `useMemberAccess` too.

## 3. Types
```ts
export enum HelpTopic {
  GettingStarted = "getting-started",
  Content = "content",
  Publishing = "publishing",
  ManageSchool = "manage-school",
  Platform = "platform",
}

export enum GuideAudienceKind {
  Everyone = "everyone",
  Section = "section",
  Capability = "capability",
  WithoutCapability = "without-capability",
}

export type GuideAudience =
  | { kind: GuideAudienceKind.Everyone }
  | { kind: GuideAudienceKind.Section; section: ScreenSection }
  | { kind: GuideAudienceKind.Capability; capability: Capability }
  | { kind: GuideAudienceKind.WithoutCapability; capability: Capability };

export interface HelpStep {
  text: string;
  icon?: LucideIcon;
  image?: { src: string; alt: string };
}

export interface HelpGuide {
  id: string;
  topic: HelpTopic;
  title: string;
  summary: string;
  keywords: string[];
  audience: GuideAudience;
  steps: HelpStep[];
  tips?: string[];
  related?: string[];
}
```

## 4. Logic
- `isGuideVisible(membership, guide)`: `Everyone` → true; `Section` → `canEditSection`; `Capability` → `canPerform`; `WithoutCapability` → `!canPerform`. Exhaustive switch. No permission rule is written again.
- `filterGuides(guides, query)`: case-insensitive match on title, summary and keywords.
- `groupGuidesByTopic(guides)`: in `HelpTopic` order, empty topics dropped.
- `useHelpGuidePage()`: reads `guideId`; not found or not visible → `<Navigate to=".." replace />`. Related links list only visible guides.

## 5. UI
- `HelpPage`: `useSetPageTitle("Help")`, then `YourAccessCard`, `SearchBar` (placeholder "Search help"), then one white sheet (`--radius-sheet`) with topic headings and rows (title, summary, chevron, `--color-row-line`, `--color-row-hover`). Empty search: "No guides match “<query>”."
- `YourAccessCard`: role tag, section tags; when `!canPublish`: "To publish, invite people or change settings, ask a school admin."
- `HelpGuidePage`: page title = guide title; summary; `<ol>` of steps (text, icon chip, image with `loading="lazy"`, `width: 100%`, 1px `--color-line` border); "Tips"; "Related guides"; "Back to help" link.
- No hex colours, no shadows.

## 6. Guides
`[Icon]` is the lucide icon for that step. Before committing each guide, open the screen and confirm every label.

### Getting started (Everyone)
| id | Title | Steps | Tips |
|---|---|---|---|
| `find-your-way` | Find your way around | 1. Use the menu on the left. On a phone, open it with the menu button `[Menu]`. 2. The trail at the top shows where you are. 3. Open your name at the bottom of the menu for Your profile, Help and Sign out. | You only see the sections you can work on. |
| `saving` | How saving works | 1. Change a field and move away from it. There is no Save button on pages. 2. Watch for "Saved to your draft" at the top. 3. The website does not change until the draft is published. | "Offline: changes will sync" means they are sent when you reconnect. Lunch items are the exception: press Save. |
| `undo-changes` | Undo or restore a change | 1. Press "Review changes" at the top. 2. Press "Undo this change" next to it. 3. To go back further, use "Restore to here". | A restore cannot be redone. |
| `archive-delete` | Archive or delete | 1. Press Archive `[Archive]` to take an item off the website. 2. Turn on the Archived filter to find it, then press Restore `[ArchiveRestore]`. | Only admins can delete, and usually only after archiving. |
| `your-profile` | Change your name, email or password | 1. Open your name, then "Your profile". 2. Change the name, email or password and press its button. | These apply straight away. Changing the password signs out your other devices. |
| `activity` | See what changed | 1. Open Activity `[History]`. 2. Filter by section, person or date. | |

### Content (Section audience, section in brackets)
| id | Title | Steps | Tips |
|---|---|---|---|
| `post-announcement` (announcements) | Post an announcement | 1. Press "Post an announcement" `[Plus]`. 2. Write a headline and "What is the news?". 3. Use "Add to your post" for a photo, link or document. 4. Set "Publish" and "Hide after". 5. Check "As families will see it", then press Done. | Left empty, "Hide after" is 30 days after publishing. "Pin to the top" keeps it first. |
| `share-facebook` (announcements) | Share an announcement on Facebook | 1. Find an announcement that is Live. 2. Press "Share to Facebook" `[Share2]`. 3. Choose the school page in Facebook's window. | The button is off until the announcement is published. |
| `add-event` (events) | Add an event | 1. Press "Add an event" `[Plus]` or click a day. 2. Type a title and the start and end, then Save. 3. Press "More options" for place, description, team, link and photo. | "Hide from the website" keeps it in the admin only. |
| `term-dates` (terms) | Set term dates | 1. Open Term dates and choose the school year. 2. Press "Add a term". 3. Fill Term, Begins, Ends and the mid-term note. | "Copy from" brings the terms of another year. |
| `lunch-week` (lunch) | Publish a week's lunch menu | 1. Pick the week. 2. Press "Add item" under a day. 3. Fill name, kind, price and photo, then Save. 4. Use "Mark as no lunch" for days without lunch. | An empty day shows "Menu to be confirmed". |
| `lunch-copy` (lunch) | Reuse a lunch menu | 1. Press "Copy last week" or "Copy to next week". 2. For several weeks, press "Repeat until a date". | Weeks that already have a menu are skipped. |
| `upload-document` (documents) | Upload a document | 1. Press "Upload documents" `[Upload]`. 2. Drop PDFs or photos. 3. Fill Name, Type and School year. 4. Press Done. | 10 MB per file. |
| `replace-document` (documents) | Replace a document's file | 1. Open the document. 2. Press "Replace file" and choose the new one. | Links use the new file after you publish. |
| `uniforms` (uniforms) | Update uniforms | 1. Press "Add uniform group" or open a group. 2. Add options with a caption and photo. 3. Write the rules. | Upload the uniform guide in Documents. |
| `add-staff` (people) | Add a staff member | 1. Open Academics, then People. 2. Press "Add staff member". 3. Fill name, role and bio, and add a photo. 4. Drag to set the order. | |
| `student-leaders` (people) | Add a student leader | 1. In People, choose "Student leaders" and the school year. 2. Press "Add student leader". 3. Record parental consent. | Without consent the student is not shown. Keep consent forms in the school office. |
| `athletics-teams` (athletics) | Add a team | 1. Open Athletics, then Teams. 2. Press "Add team". 3. Fill name, groups and coach, and add a photo. | |
| `athletics-honours` (athletics) | Add an honour | 1. Open Athletics, then Honours. 2. Press "New honour". 3. Add a title and year, then description and photo. | Up to 3 can be featured. |
| `admissions-apply` (admissions) | Update how to apply | 1. Open Admissions, then How to apply. 2. Add, edit or drag steps and the items to bring. 3. Upload the application form (PDF). | Text in [square brackets] shows as a placeholder. |
| `admissions-dates-fees` (admissions) | Update key dates and fees | 1. Open Key dates and press "Add a date". 2. Open Fees & payment and press "Add a fee" or "Add a payment method". | Amounts show exactly as typed. |
| `divisions-grades` (academics) | Set up divisions and grades | 1. In Divisions, add a division and choose its leader. 2. In Grades, press "Add grade" under a division. | A division with subdivisions or grades cannot be removed. |
| `courses` (academics) | Add a course | 1. In Courses, press "Add category" if needed. 2. Press "Add course". 3. On the course page pick its grades, book lists and curriculum. | "Show on website" off hides it. |
| `achievements` (academics) | Add an achievement | 1. Open Academics, then Achievements. 2. Press "New achievement". 3. Add title, year, description and photo. | Athletic honours are under Athletics. |
| `school-day` (academics) | Set the school day | 1. Open Academics, then School day. 2. Press "Add schedule". 3. Add each time and activity. | |
| `about-pages` (about) | Edit the About page | 1. Open About. 2. Choose Why us?, History or Principles. 3. Add or edit rows and drag to order. | |
| `gallery` (gallery) | Add gallery photos | 1. Press "Add photos". 2. Open each photo and describe it. 3. Press "Show on home" for up to five. 4. Use Categories to group them. | A photo marked decorative needs no description. |

Section editors allowed to edit one section also upload that section's document type from the section itself (`canEditDocumentType`); mention this in the tips of `uniforms` and `admissions-apply`.

### Publishing
| id | Title | Audience | Steps | Tips |
|---|---|---|---|---|
| `submit-approval` | Send your changes for approval | WithoutCapability `PublishDraft` | 1. Press "Review changes". 2. Undo anything you do not want. 3. Press "Submit for approval", add a note, press Submit. | Your editing pauses until the admin publishes or sends back. Press Recall to take it back. |
| `publish` | Review and publish | Capability `PublishDraft` | 1. Press "Review changes". 2. Untick anything to hold back. 3. Press "Check before publishing". 4. Press "Publish". | The website updates a few minutes later. |
| `approve-drafts` | Approve an editor's changes | Capability `PublishDraft` | 1. Open Approvals at the top. 2. Press Review. 3. Publish, "Send back" with a note, or Discard. | |
| `resolve-clash` | Resolve a clash | Everyone | 1. Open the clash banner or "Resolve". 2. Choose "Use published value" or "Keep draft value" for each. 3. Press "Resolve all". | A clash happens when someone else published the same field first. |

### Manage school
| id | Title | Audience | Steps | Tips |
|---|---|---|---|---|
| `messages` | Answer website messages | `SeeMessages` | 1. Open Messages. 2. Open one and press "Reply by email". 3. Press "Mark as handled". | Old messages are deleted automatically. |
| `invite-user` | Invite someone | `ManageUsers` | 1. Open Users, press "Invite someone". 2. Enter the email and choose a role and sections. 3. Press "Send invitation". | The invitation lasts 24 hours. Use "Resend invitation". |
| `change-access` | Change or turn off access | `ManageUsers` | 1. Open Users and the person. 2. Change role or sections, or press "Turn off account". | A school needs at least one admin. |
| `school-details` | Update contact, bank, athletics and portal details | `ManageSettings` | 1. Open Settings. 2. Choose Contact details, Bank details, Athletics or Portals. 3. Fill the fields, then publish from "Review changes". | Bank details are public once published. |
| `branding` | Change colours, logo and theme of the year | `ManageSettings` | 1. Open Settings, then Branding for colours and logo. 2. Open School year for the theme of the year. 3. Publish. | Colours that are hard to read cannot be saved. |
| `new-school-year` | Start a new school year | `PublishDraft` | 1. Open Settings, School year, "Start a new school year". 2. Follow the steps and press "Create draft". 3. Review and publish. | Nothing goes live until you publish. |

### Platform
| id | Title | Audience | Steps |
|---|---|---|---|
| `create-school` | Create a school | `ManagePlatform` | 1. Open Schools and press "Create school". 2. Fill School details, Brand, First admin and the school year. 3. Check and press "Create school". |

## Commands
`npx eslint --fix <each file>`, `pnpm --filter admin typecheck`. More than 15 files: split the commit (types and hook; guides; pages and routes).
