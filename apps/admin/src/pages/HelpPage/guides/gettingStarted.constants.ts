import { Archive, ArchiveRestore, History, Menu } from "lucide-react";

import { GuideAudienceKind, HelpTopic } from "../HelpPage.types";
import type { HelpGuide } from "../HelpPage.types";

const audience = { kind: GuideAudienceKind.Everyone } as const;
const topic = HelpTopic.GettingStarted;

export const GETTING_STARTED_GUIDES: HelpGuide[] = [
  {
    id: "find-your-way",
    topic,
    audience,
    title: "Find your way around",
    summary: "The menu, the trail at the top and your own account menu.",
    keywords: ["menu", "navigation", "sidebar", "sign out", "profile"],
    steps: [
      { text: "Use the menu on the left. On a phone, open it with the Open menu button.", icon: Menu, image: { src: "/help/find-your-way-1.webp", alt: "The dashboard with the menu down the left side" } },
      { text: "The trail at the top shows where you are." },
      { text: "Open your name at the bottom of the menu for Your profile, Help and Sign out." },
    ],
    tips: ["You only see the sections you can work on."],
  },
  {
    id: "saving",
    topic,
    audience,
    title: "How saving works",
    summary: "Changes save to your draft. The website changes only after publishing.",
    keywords: ["save", "autosave", "draft", "offline"],
    steps: [
      { text: "Change a field and move away from it. There is no Save button on pages." },
      { text: "Watch for “Saved to your draft” at the top.", image: { src: "/help/saving-2.webp", alt: "Contact details with “Saved to your draft” at the top" } },
      { text: "The website does not change until the draft is published." },
    ],
    tips: [
      "“Offline: changes will sync” means they are sent when you reconnect.",
      "Lunch items and the quick event box are the exceptions: press Save.",
    ],
  },
  {
    id: "undo-changes",
    topic,
    audience,
    title: "Undo or restore a change",
    summary: "Take back something you changed before it is published.",
    keywords: ["revert", "mistake", "history", "review"],
    steps: [
      { text: "Press “Review changes” at the top. It appears once you have changed something." },
      { text: "Press “Undo this change” next to the change.", image: { src: "/help/undo-changes-2.webp", alt: "Review changes with the Undo this change button next to a change" } },
      { text: "To go back further, use “Restore to here”." },
    ],
    tips: ["A restore cannot be redone."],
  },
  {
    id: "archive-delete",
    topic,
    audience,
    title: "Archive or delete",
    summary: "Take an item off the website and bring it back.",
    keywords: ["remove", "restore", "hide", "bin"],
    steps: [
      { text: "Press Archive to take an item off the website.", icon: Archive },
      { text: "Find it again (for example with the Archived filter, or “Show archived” in Documents), then press Restore.", icon: ArchiveRestore, image: { src: "/help/archive-delete-2.webp", alt: "Announcements filtered to Archived" } },
    ],
    tips: ["Only admins can delete, and usually only after archiving."],
  },
  {
    id: "your-profile",
    topic,
    audience,
    title: "Change your name, email or password",
    summary: "Your own account details.",
    keywords: ["account", "profile", "password", "email", "sessions"],
    steps: [
      { text: "Open your name, then “Your profile”." },
      { text: "Change the name, email or password and press its button.", image: { src: "/help/your-profile-2.webp", alt: "Your profile with the name and email cards" } },
    ],
    tips: ["These apply straight away. Changing the password signs out your other devices."],
  },
  {
    id: "activity",
    topic,
    audience,
    title: "See what changed",
    summary: "Who changed what, and when.",
    keywords: ["history", "log", "who"],
    steps: [
      { text: "Open Activity.", icon: History },
      { text: "Filter by section, person or date.", image: { src: "/help/activity-2.webp", alt: "Activity with its section, person and date filters" } },
    ],
  },
];
