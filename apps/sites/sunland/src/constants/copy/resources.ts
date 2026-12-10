import { AppRoute } from "~constants";

export const RESOURCES_COPY = {
  title: "Parent resources",
  lede: "Uniforms, book lists, lunch, fees and forms. Documents are updated at the start of each term.",
  fallbackYear: "this year",
};

export const UNIFORMS_COPY = {
  heading: "Uniforms",
  headingYearJoiner: "for",
  note: "Worn on non-PE days. Each grade group has two options to choose from.",
  supplierNote: "Uniforms are sold at [store name and address], Freeport. Name labels should be sewn into every item.",
  guide: "Full uniform guide (PDF)",
  emptyTitle: "Uniform details coming soon",
  emptyTextPrefix: "Uniform information for",
  emptyTextSuffix: "will be posted here. Questions? Contact the office.",
  contact: { label: "Contact the office", to: AppRoute.Contact },
};

export const BOOKS_COPY = {
  heading: "Book lists",
  allGrades: "All grades",
  filtersLabel: "Book lists by grade",
  pdfButton: "Download PDF",
  pdfBusy: "Making your PDF…",
  pdfFailed: "We couldn't make the PDF. Please try again.",
  pdfDocumentTitle: "book-lists",
  pdfPrinted: "Printed",
  noteSuffix: "by grade. Available from [bookstores] in Freeport.",
  emptyTitle: "Book lists coming soon",
  emptyTextPrefix: "Book lists for",
  emptyTextSuffix: "will be posted before the start of term.",
};

export const LUNCH_COPY = {
  heading: "Lunch",
  note: "Hot lunch is served every school day.",
  price: "Lunch costs [$] a day or [$] a week, paid at the canteen. Please tell the office in writing about allergies.",
  documentSuffix: "(PDF)",
  weekTitles: { current: "This week's menu", next: "Next week's menu", last: "Last week's menu" },
  weekOf: "Week of",
  today: "Today",
  noLunch: "No lunch",
  toBeConfirmed: "Menu to be confirmed",
  special: "Special",
  emptyTitle: "This week's menu hasn't been posted yet",
  emptyText: "Please check back soon.",
};

export const FEES_COPY = {
  heading: "Fees and payment",
  intro: "Tuition is due on the first day of each term.",
  emptyTitle: "Fees and payment",
  emptyText: "Contact the office about fees and payment.",
};

export const FORMS_COPY = {
  heading: "Forms",
  emptyTitle: "Forms",
  emptyText: "Forms are available from the school office.",
};
