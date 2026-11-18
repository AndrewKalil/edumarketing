/**
 * Content model: the domain types every page and the data layer use.
 *
 * - Field names match the columns in supabase/schema.sql exactly (snake_case), so Phase 1 JSON,
 *   Phase 2 rows and the import script share one shape. If the owner's standards require camelCase
 *   in app code, map once inside the data layer; keep the JSON and DB in snake_case.
 * - Phase 1 JSON omits audit fields (created_by etc.). Every content row still has id, status and
 *   sort_order so the same visibility rules apply.
 * - Times are ISO-8601 strings with offset (e.g. "2026-11-12T15:00:00-05:00"). Dates are "YYYY-MM-DD".
 * - Text containing "[" … "]" is a placeholder the school must confirm. Render it as-is; never invent values.
 * - See docs/04_TECHNICAL_DESIGN.md §4 for visibility rules.
 */

export type UUID = string;
export type ISODateTime = string;
export type ISODate = string;
export type Markdown = string;

export type ContentStatus = 'draft' | 'published' | 'archived';

/** Fields every editable content row has. */
export interface ContentBase {
  id: UUID;
  school_id?: UUID;          // implied by the folder in Phase 1
  status: ContentStatus;
  sort_order: number;
  published_at?: ISODateTime | null;
  created_at?: ISODateTime;
  updated_at?: ISODateTime;
  created_by?: UUID | null;
  updated_by?: UUID | null;
}

/** Optional image. If image_path is set, image_alt is REQUIRED (empty string only for decorative). */
export interface ImageFields {
  image_path?: string | null;      // Phase 1: "/media/sunland/x.jpg"; Phase 2: storage path
  image_alt?: string | null;
  image_position?: string | null;  // CSS object-position, e.g. "center 30%"
}

// ---------------------------------------------------------------------------
// School
// ---------------------------------------------------------------------------
export interface School {
  id: UUID;
  name: string;
  short_name: string;
  slug: string;
  plan: 'tier1' | 'tier2';
  primary_domain?: string | null;
  timezone: string;                 // "America/Nassau"
  current_school_year?: string | null; // "2026-27"; null → derive Aug–Jul
  motto?: string | null;
  watchword?: string | null;
  athletics_name?: string | null;
  facebook_url?: string | null;
  address?: string | null;
  phone?: string | null;
  email?: string | null;
  office_hours?: string | null;
  map_embed_url?: string | null;
  theme_year?: string | null;
  theme_text?: string | null;
  theme_reference?: string | null;
  hero_image_path?: string | null;
  hero_image_alt?: string | null;
  hero_image_position?: string | null;
  default_og_image_path?: string | null;
  /** Theme inputs (docs/07 §16). All colours are derived from these by deriveTheme(). */
  brand_primary: string;                    // hex, required
  brand_accent?: string | null;             // hex, optional: derived when empty
  theme_overrides?: Partial<Record<ThemeToken, string>>; // platform admin only
  theme_tokens?: Partial<Record<ThemeToken, string>>;    // generated on save; empty in the Phase 1 seed (derived at build)
  crest_path?: string | null;
  crest_alt?: string | null;
  wordmark_line1?: string | null;
  wordmark_line2?: string | null;
}

/** Every themed CSS custom property. Keep in sync with deriveTheme (design-reference/assets/theme.js). */
export type ThemeToken =
  | '--color-primary' | '--color-primary-hover' | '--color-primary-deep' | '--color-primary-rgb' | '--color-primary-deep-rgb'
  | '--color-on-primary' | '--color-on-primary-soft' | '--color-footer-text' | '--color-footer-base'
  | '--color-accent' | '--color-accent-dark' | '--color-accent-light' | '--color-accent-on-dark'
  | '--color-tint-1' | '--color-tint-1-border' | '--color-tint-hover' | '--color-tint-2' | '--color-surface-subtle'
  | '--color-ink' | '--color-ink-2' | '--color-muted' | '--color-line' | '--color-input-border'
  | '--color-placeholder-bg' | '--color-placeholder-border' | '--color-placeholder-icon'
  | '--color-skeleton' | '--color-toggle-off' | '--color-white';

// ---------------------------------------------------------------------------
// Calendar
// ---------------------------------------------------------------------------
export type EventCategory = 'school' | 'athletics' | 'chapel' | 'holiday' | 'exam' | 'other';

export interface SchoolEvent extends ContentBase, ImageFields {
  title: string;
  /** null only in the Phase 1 seed when date_tbc is true (the DB column is NOT NULL). */
  starts_at: ISODateTime | null;
  ends_at?: ISODateTime | null;
  all_day: boolean;
  place?: string | null;
  category: EventCategory;
  description_md?: Markdown | null;
  hidden: boolean;
  /**
   * Phase 1 seed only: the date is not confirmed yet ("[Date]"). Shown with date_text instead of a date,
   * listed under month_hint. Not a DB column; such events are not imported until a real date is set.
   */
  date_tbc?: boolean;
  date_text?: string;
  month_hint?: string;
}

export interface Term extends ContentBase {
  school_year: string;
  name: string;
  starts_on: ISODate;
  ends_on: ISODate;
  midterm_note?: string | null;
}

// ---------------------------------------------------------------------------
// Announcements (Phase 2)
// ---------------------------------------------------------------------------
export interface Announcement extends ContentBase, ImageFields {
  title: string;
  slug: string;
  description_md: Markdown;
  publish_at: ISODateTime;
  expires_at?: ISODateTime | null;
  pinned: boolean;
  link_url?: string | null;
  document_id?: UUID | null;
}

// ---------------------------------------------------------------------------
// Lunch
// ---------------------------------------------------------------------------
export type LunchItemKind = 'main' | 'side' | 'drink' | 'dessert' | 'snack';

export interface LunchItem extends ImageFields {
  id: UUID;
  name: string;
  description?: string | null;
  kind: LunchItemKind;
  is_special: boolean;
  price?: number | null;
  dietary_tags: string[];
  sort_order: number;
}

export interface LunchDay {
  id: UUID;
  weekday: 1 | 2 | 3 | 4 | 5;       // Monday = 1
  no_lunch: boolean;
  note?: string | null;
  items: LunchItem[];               // nested in JSON / assembled by data layer
}

export interface LunchWeek extends ContentBase, ImageFields {
  week_start: ISODate;              // must be a Monday
  title?: string | null;
  notes_md?: Markdown | null;
  copied_from_week_id?: UUID | null;
}

export interface LunchWeekFull extends LunchWeek {
  days: LunchDay[];
}

// ---------------------------------------------------------------------------
// Documents
// ---------------------------------------------------------------------------
export type DocumentType =
  | 'book_list' | 'uniform_guide' | 'application_form' | 'medical_form' | 'permission_form'
  | 'athletics_form' | 'lunch_menu' | 'calendar' | 'handbook' | 'announcement_attachment' | 'other';

export interface SchoolDocument extends ContentBase {
  name: string;
  description?: string | null;
  type: DocumentType;
  grade?: string | null;
  school_year?: string | null;
  /** null in the seed = file not yet supplied by the school; render the link disabled with "(coming soon)". */
  file_path: string | null;
  file_size?: number | null;
  mime_type?: string | null;
}

// ---------------------------------------------------------------------------
// People
// ---------------------------------------------------------------------------
export type PersonCategory = 'staff' | 'student';
export type StaffRole =
  | 'principal' | 'vice_principal' | 'senior_master' | 'lead_teacher' | 'teacher' | 'coach' | 'office' | 'other';
export type StudentRole = 'head_prefect' | 'deputy_head_prefect' | 'prefect';
export type PersonRole = StaffRole | StudentRole;
export type PersonDivision = 'high_school' | 'lower_school' | 'whole_school';
export type PersonGender = 'female' | 'male' | 'unspecified';

export interface Person extends ContentBase, ImageFields {
  category: PersonCategory;
  role: PersonRole;
  /** Overrides the gender-derived label (docs/04 §5.9). */
  display_title?: string | null;
  honorific?: string | null;
  name: string;
  division?: PersonDivision | null;
  gender: PersonGender;
  profile_url?: string | null;
  school_year?: string | null;      // required for students
  consent_recorded: boolean;        // must be true to publish a student
  show_on_site: boolean;
}

// ---------------------------------------------------------------------------
// Athletics
// ---------------------------------------------------------------------------
export interface Team extends ContentBase, ImageFields {
  name: string;
  groups_text?: string | null;
  coach_name?: string | null;
  coach_person_id?: UUID | null;
}

export interface Honour extends ContentBase {
  year_label: string;
  title: string;
}

// ---------------------------------------------------------------------------
// Uniforms
// ---------------------------------------------------------------------------
export interface UniformOption extends ImageFields {
  id: UUID;
  caption: string;
  sort_order: number;
}

export interface UniformGroup extends ContentBase {
  label: string;
  rules_md?: Markdown | null;
}

export interface UniformGroupFull extends UniformGroup {
  options: UniformOption[];
}

// ---------------------------------------------------------------------------
// Admissions
// ---------------------------------------------------------------------------
export interface AdmissionsStep extends ContentBase { title: string; body_md?: Markdown | null; }
export interface AdmissionsDate extends ContentBase { label: string; date_text: string; }
export interface Fee extends ContentBase { level: string; amount_text: string; note?: string | null; }
export interface RequiredDocument extends ContentBase { label: string; note?: string | null; }

export interface AdmissionsContent {
  steps: AdmissionsStep[];
  dates: AdmissionsDate[];
  fees: Fee[];
  required_documents: RequiredDocument[];
}

// ---------------------------------------------------------------------------
// Academics
// ---------------------------------------------------------------------------
export interface CourseColumn { id: UUID; heading: string; sort_order: number; }
export interface CourseRow extends ContentBase { cells: string[]; }
export interface CourseTable { columns: CourseColumn[]; rows: CourseRow[]; }

export interface TimetableRow extends ContentBase { time_text: string; activity: string; }

// ---------------------------------------------------------------------------
// About
// ---------------------------------------------------------------------------
export interface AboutReason extends ContentBase { title: string; body_md?: Markdown | null; }
export interface HistoryItem extends ContentBase { year_label: string; body_md: Markdown; }
export interface Principle extends ContentBase { title: string; body_md: Markdown; }

export interface AboutContent {
  reasons: AboutReason[];
  history: HistoryItem[];
  principles: Principle[];
}

// ---------------------------------------------------------------------------
// Page content (free text blocks on fixed pages)
// ---------------------------------------------------------------------------
export interface PageSection extends ContentBase, ImageFields {
  page_key: string;
  section_key: string;
  heading?: string | null;
  body_md?: Markdown | null;
  /** Extra structured bits: button labels, image lists (e.g. home mosaic), captions. */
  data: Record<string, unknown>;
}

/** Image entry used inside PageSection.data (e.g. home/mosaic.images). */
export interface CaptionedImage {
  image_path: string;
  image_alt: string;
  image_position?: string;
  caption_title?: string;
  caption?: string;
}

// ---------------------------------------------------------------------------
// Seed file shape (content/sunland-seed.json)
// ---------------------------------------------------------------------------
export interface SchoolContentBundle {
  school: School;
  events: SchoolEvent[];
  terms: Term[];
  announcements: Announcement[];
  lunch_weeks: LunchWeekFull[];
  documents: SchoolDocument[];
  people: Person[];
  teams: Team[];
  honours: Honour[];
  uniform_groups: UniformGroupFull[];
  admissions: AdmissionsContent;
  courses: CourseTable;
  timetable: TimetableRow[];
  about: AboutContent;
  page_content: PageSection[];
}
