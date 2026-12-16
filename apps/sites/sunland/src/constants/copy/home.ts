// Fixed copy of the Home page, from design-reference/home.html and content/sunland-seed.json.
import { AppRoute } from "../routes";

export const INTRO_COPY = {
  heading: "Welcome to Sunland Baptist Academy",
  paragraphs: [
    "Sunland Baptist Academy is a premier Christian educational institution in The Bahamas, dedicated to nurturing and empowering young minds through academic excellence, Christian values, and holistic development. We are committed to providing a supportive and enriching learning environment where children are encouraged to discover their God-given potential, develop strong character, and build a solid foundation for lifelong success.",
    "At Sunland Baptist Academy, we believe in educating the whole child (academically, spiritually, socially, and morally) while preparing tomorrow’s leaders to make a positive impact in their communities and beyond.",
  ],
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
  intro:
    "Our head boy, head girl and deputies represent Sunland at school events and in the community.",
};

export const SCHOOL_LEADERS_COPY = {
  heading: "Our school leadership",
  intro: "The principal, senior mistresses and lead teachers who lead each part of the school.",
  link: { label: "Meet the leadership team", to: `${AppRoute.About}#leadership` },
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
