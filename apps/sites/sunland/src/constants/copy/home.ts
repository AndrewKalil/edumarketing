// Fixed copy of the Home page, from design-reference/home.html and content/sunland-seed.json.
import { AppRoute } from "../routes";

export const INTRO_COPY = {
  heading: "A Baptist school for Freeport families, from pre-K to Grade 12",
  lede: "Sunland Baptist Academy teaches discipline, Christian values and knowledge, the three words on our crest. Children can start with us in pre-K and stay until they graduate.",
  body: "Our elementary school covers pre-K to Grade 6, and our high school Grades 7 to 12. Every school day begins with devotions, and every student is known by name.",
  primaryAction: { label: "About Sunland", to: AppRoute.About },
  secondaryAction: { label: "Arrange a visit", to: AppRoute.Contact },
};

export const QUICK_LINKS_COPY = {
  label: "Popular pages",
  admissions: { title: "Admissions", detailPrefix: "Places for" },
  calendar: { title: "Calendar", detail: "Term dates and events" },
  uniforms: { title: "Uniforms", detail: "What to wear, by grade" },
  athletics: { detail: "Teams and honours" },
};

export const LEADERSHIP_COPY = {
  heading: "Student leadership",
  intro: "Our head boy, head girl and deputies represent Sunland at school events and in the community.",
};

// Written about one person. The section only shows while that person is the principal in the admin.
export const WELCOME_COPY = {
  writtenFor: "Kellie Brown",
  headingPrefix: "Welcome,",
  lede: "Sunland welcomes Ms. Kellie Brown as our new principal for the 2026–27 school year.",
  paragraphs: [
    "Ms. Brown brings vision, dedication and wide experience in education leadership, and a commitment to helping every student grow in spirit, mind and purpose.",
    "[A short welcome message from Ms. Brown to families, in her own words.]",
  ],
  link: { label: "Meet our leadership team", to: `${AppRoute.About}#leadership` },
};

export const MOSAIC_COPY = {
  heading: "Life at Sunland",
  link: { label: "View gallery", to: AppRoute.Gallery },
  imageSizes: "(max-width: 768px) 100vw, 50vw",
};

export const HERO_COPY = {
  regionLabel: "Welcome and latest announcements",
  slideRole: "slide",
  carouselRole: "carousel",
  pinned: "Pinned",
  announcement: "Announcement",
  button: "See it in announcements",
  previous: "Previous slide",
  next: "Next slide",
  controlsLabel: "Choose a slide",
  introDot: "Welcome",
};

export const COMING_UP_COPY = {
  heading: "Coming up",
  empty: "No upcoming events have been posted yet.",
  today: "Today",
  link: { label: "Full calendar", to: AppRoute.Calendar },
};

export const ADMISSIONS_TEASER_COPY = {
  heading: "Admissions",
  body: "Visit the school, return the application form and your child will sit a short entrance assessment in English and maths.",
  link: { label: "How to apply", to: AppRoute.Admissions },
};
