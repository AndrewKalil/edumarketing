export enum SectionKey {
  Announcements = "announcements",
  Events = "events",
  Terms = "terms",
  Lunch = "lunch",
  Documents = "documents",
  People = "people",
  Athletics = "athletics",
  Uniforms = "uniforms",
  Admissions = "admissions",
  Academics = "academics",
  About = "about",
  Gallery = "gallery",
  Pages = "pages",
}

export enum MemberRole {
  SchoolAdmin = "school_admin",
  Editor = "editor",
  SectionEditor = "section_editor",
}

export enum DocumentType {
  UniformGuide = "uniform_guide",
  ApplicationForm = "application_form",
  MedicalForm = "medical_form",
  PermissionForm = "permission_form",
  AthleticsForm = "athletics_form",
  LunchMenu = "lunch_menu",
  Calendar = "calendar",
  Handbook = "handbook",
  AnnouncementAttachment = "announcement_attachment",
  Other = "other",
}

export enum EventCategory {
  School = "school",
  Athletics = "athletics",
  Chapel = "chapel",
  Holiday = "holiday",
  Exam = "exam",
  Other = "other",
}

export enum LunchItemKind {
  Main = "main",
  Side = "side",
  Drink = "drink",
  Dessert = "dessert",
  Snack = "snack",
}

export enum ChangeOp {
  Create = "create",
  Update = "update",
  Archive = "archive",
  Restore = "restore",
  Delete = "delete",
}

export enum ChangeState {
  Pending = "pending",
  Published = "published",
  Undone = "undone",
  Conflicted = "conflicted",
  Dropped = "dropped",
}

export enum DraftStatus {
  Open = "open",
  Submitted = "submitted",
  Published = "published",
  Conflicted = "conflicted",
  Discarded = "discarded",
}

export enum MediaBucket {
  Images = "images",
  Documents = "documents",
}

export enum PersonCategory {
  Staff = "staff",
  Student = "student",
}

export enum PersonRole {
  Principal = "principal",
  VicePrincipal = "vice_principal",
  SeniorMaster = "senior_master",
  LeadTeacher = "lead_teacher",
  Teacher = "teacher",
  Coach = "coach",
  Office = "office",
  Founder = "founder",
  Chairperson = "chairperson",
  SpiritualAdvisor = "spiritual_advisor",
  OperationsManager = "operations_manager",
  Other = "other",
  HeadPrefect = "head_prefect",
  DeputyHeadPrefect = "deputy_head_prefect",
  Prefect = "prefect",
}

export enum PersonGender {
  Female = "female",
  Male = "male",
  Unspecified = "unspecified",
}
