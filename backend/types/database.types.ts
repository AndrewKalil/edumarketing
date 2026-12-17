
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "public": {
          Tables: {
            "about_reasons": {
                  Row: {
                    "archived_at": string | null,"body_md": string | null,"created_at": string,"created_by": string | null,"id": string,"published_at": string | null,"school_id": string,"sort_order": number,"title": string,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "archived_at"?: string | null,"body_md"?: string | null,"created_at"?: string,"created_by"?: string | null,"id"?: string,"published_at"?: string | null,"school_id": string,"sort_order"?: number,"title": string,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "archived_at"?: string | null,"body_md"?: string | null,"created_at"?: string,"created_by"?: string | null,"id"?: string,"published_at"?: string | null,"school_id"?: string,"sort_order"?: number,"title"?: string,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "about_reasons_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"achievements": {
                  Row: {
                    "archived_at": string | null,"created_at": string,"created_by": string | null,"description": string | null,"id": string,"image_media_id": string | null,"is_featured": boolean,"published_at": string | null,"school_id": string,"sort_order": number,"title": string,"updated_at": string,"updated_by": string | null,"year_label": string
                  }
                  ComputedFields: never
                  Insert: {
                    "archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"description"?: string | null,"id"?: string,"image_media_id"?: string | null,"is_featured"?: boolean,"published_at"?: string | null,"school_id": string,"sort_order"?: number,"title": string,"updated_at"?: string,"updated_by"?: string | null,"year_label": string
                  }
                  Update: {
                    "archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"description"?: string | null,"id"?: string,"image_media_id"?: string | null,"is_featured"?: boolean,"published_at"?: string | null,"school_id"?: string,"sort_order"?: number,"title"?: string,"updated_at"?: string,"updated_by"?: string | null,"year_label"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "achievements_image_media_id_fkey"
      columns: ["image_media_id"]
isOneToOne: false
      referencedRelation: "media"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "achievements_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"activity_log": {
                  Row: {
                    "action": Database["public"]['Enums']["activity_action"],"created_at": string,"id": number,"row_id": string | null,"school_id": string,"section": Database["public"]['Enums']["section_key"] | null,"summary": string | null,"table_name": string,"user_id": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "action": Database["public"]['Enums']["activity_action"],"created_at"?: string,"id"?: never,"row_id"?: string | null,"school_id": string,"section"?: Database["public"]['Enums']["section_key"] | null,"summary"?: string | null,"table_name": string,"user_id"?: string | null
                  }
                  Update: {
                    "action"?: Database["public"]['Enums']["activity_action"],"created_at"?: string,"id"?: never,"row_id"?: string | null,"school_id"?: string,"section"?: Database["public"]['Enums']["section_key"] | null,"summary"?: string | null,"table_name"?: string,"user_id"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "activity_log_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"admission_dates": {
                  Row: {
                    "archived_at": string | null,"created_at": string,"created_by": string | null,"date_text": string,"id": string,"label": string,"published_at": string | null,"school_id": string,"sort_order": number,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"date_text": string,"id"?: string,"label": string,"published_at"?: string | null,"school_id": string,"sort_order"?: number,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"date_text"?: string,"id"?: string,"label"?: string,"published_at"?: string | null,"school_id"?: string,"sort_order"?: number,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "admission_dates_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"admission_steps": {
                  Row: {
                    "archived_at": string | null,"body_md": string | null,"created_at": string,"created_by": string | null,"id": string,"published_at": string | null,"school_id": string,"sort_order": number,"title": string,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "archived_at"?: string | null,"body_md"?: string | null,"created_at"?: string,"created_by"?: string | null,"id"?: string,"published_at"?: string | null,"school_id": string,"sort_order"?: number,"title": string,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "archived_at"?: string | null,"body_md"?: string | null,"created_at"?: string,"created_by"?: string | null,"id"?: string,"published_at"?: string | null,"school_id"?: string,"sort_order"?: number,"title"?: string,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "admission_steps_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"announcements": {
                  Row: {
                    "archived_at": string | null,"body_md": string | null,"created_at": string,"created_by": string | null,"document_id": string | null,"expires_at": string | null,"id": string,"image_media_id": string | null,"is_pinned": boolean,"is_welcome": boolean,"link_url": string | null,"publish_at": string,"published_at": string | null,"school_id": string,"slug": string,"sort_order": number,"subtitle": string | null,"title": string | null,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "archived_at"?: string | null,"body_md"?: string | null,"created_at"?: string,"created_by"?: string | null,"document_id"?: string | null,"expires_at"?: string | null,"id"?: string,"image_media_id"?: string | null,"is_pinned"?: boolean,"is_welcome"?: boolean,"link_url"?: string | null,"publish_at"?: string,"published_at"?: string | null,"school_id": string,"slug": string,"sort_order"?: number,"subtitle"?: string | null,"title"?: string | null,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "archived_at"?: string | null,"body_md"?: string | null,"created_at"?: string,"created_by"?: string | null,"document_id"?: string | null,"expires_at"?: string | null,"id"?: string,"image_media_id"?: string | null,"is_pinned"?: boolean,"is_welcome"?: boolean,"link_url"?: string | null,"publish_at"?: string,"published_at"?: string | null,"school_id"?: string,"slug"?: string,"sort_order"?: number,"subtitle"?: string | null,"title"?: string | null,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "announcements_document_id_fkey"
      columns: ["document_id"]
isOneToOne: false
      referencedRelation: "documents"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "announcements_image_media_id_fkey"
      columns: ["image_media_id"]
isOneToOne: false
      referencedRelation: "media"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "announcements_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"change_dependencies": {
                  Row: {
                    "change_id": string,"depends_on_change_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "change_id": string,"depends_on_change_id": string
                  }
                  Update: {
                    "change_id"?: string,"depends_on_change_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "change_dependencies_change_id_fkey"
      columns: ["change_id"]
isOneToOne: false
      referencedRelation: "draft_changes"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "change_dependencies_depends_on_change_id_fkey"
      columns: ["depends_on_change_id"]
isOneToOne: false
      referencedRelation: "draft_changes"
      referencedColumns: ["id"]
    }
                  ]
                },"course_categories": {
                  Row: {
                    "archived_at": string | null,"colour": string | null,"created_at": string,"created_by": string | null,"icon": string | null,"id": string,"name": string,"published_at": string | null,"school_id": string,"sort_order": number,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "archived_at"?: string | null,"colour"?: string | null,"created_at"?: string,"created_by"?: string | null,"icon"?: string | null,"id"?: string,"name": string,"published_at"?: string | null,"school_id": string,"sort_order"?: number,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "archived_at"?: string | null,"colour"?: string | null,"created_at"?: string,"created_by"?: string | null,"icon"?: string | null,"id"?: string,"name"?: string,"published_at"?: string | null,"school_id"?: string,"sort_order"?: number,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "course_categories_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"course_grades": {
                  Row: {
                    "book_list": string | null,"course_id": string,"curriculum_document_id": string | null,"grade_id": string,"id": string,"school_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "book_list"?: string | null,"course_id": string,"curriculum_document_id"?: string | null,"grade_id": string,"id"?: string,"school_id": string
                  }
                  Update: {
                    "book_list"?: string | null,"course_id"?: string,"curriculum_document_id"?: string | null,"grade_id"?: string,"id"?: string,"school_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "course_grades_course_id_fkey"
      columns: ["course_id"]
isOneToOne: false
      referencedRelation: "courses"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "course_grades_curriculum_document_id_fkey"
      columns: ["curriculum_document_id"]
isOneToOne: false
      referencedRelation: "documents"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "course_grades_grade_id_fkey"
      columns: ["grade_id"]
isOneToOne: false
      referencedRelation: "grades"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "course_grades_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"courses": {
                  Row: {
                    "archived_at": string | null,"category_id": string,"created_at": string,"created_by": string | null,"description": string | null,"id": string,"image_media_id": string | null,"name": string,"published_at": string | null,"school_id": string,"show_on_site": boolean,"slug": string,"sort_order": number,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "archived_at"?: string | null,"category_id": string,"created_at"?: string,"created_by"?: string | null,"description"?: string | null,"id"?: string,"image_media_id"?: string | null,"name": string,"published_at"?: string | null,"school_id": string,"show_on_site"?: boolean,"slug": string,"sort_order"?: number,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "archived_at"?: string | null,"category_id"?: string,"created_at"?: string,"created_by"?: string | null,"description"?: string | null,"id"?: string,"image_media_id"?: string | null,"name"?: string,"published_at"?: string | null,"school_id"?: string,"show_on_site"?: boolean,"slug"?: string,"sort_order"?: number,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "courses_category_id_fkey"
      columns: ["category_id"]
isOneToOne: false
      referencedRelation: "course_categories"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "courses_image_media_id_fkey"
      columns: ["image_media_id"]
isOneToOne: false
      referencedRelation: "media"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "courses_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"divisions": {
                  Row: {
                    "archived_at": string | null,"created_at": string,"created_by": string | null,"description": string | null,"id": string,"image_media_id": string | null,"leader_person_id": string | null,"leader_title": string | null,"name": string,"parent_id": string | null,"published_at": string | null,"school_id": string,"show_on_site": boolean,"sort_order": number,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"description"?: string | null,"id"?: string,"image_media_id"?: string | null,"leader_person_id"?: string | null,"leader_title"?: string | null,"name": string,"parent_id"?: string | null,"published_at"?: string | null,"school_id": string,"show_on_site"?: boolean,"sort_order"?: number,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"description"?: string | null,"id"?: string,"image_media_id"?: string | null,"leader_person_id"?: string | null,"leader_title"?: string | null,"name"?: string,"parent_id"?: string | null,"published_at"?: string | null,"school_id"?: string,"show_on_site"?: boolean,"sort_order"?: number,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "divisions_image_media_id_fkey"
      columns: ["image_media_id"]
isOneToOne: false
      referencedRelation: "media"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "divisions_leader_person_id_fkey"
      columns: ["leader_person_id"]
isOneToOne: false
      referencedRelation: "people"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "divisions_parent_id_fkey"
      columns: ["parent_id"]
isOneToOne: false
      referencedRelation: "divisions"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "divisions_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"document_type_sections": {
                  Row: {
                    "section": Database["public"]['Enums']["section_key"],"type": Database["public"]['Enums']["document_type"]
                  }
                  ComputedFields: never
                  Insert: {
                    "section": Database["public"]['Enums']["section_key"],"type": Database["public"]['Enums']["document_type"]
                  }
                  Update: {
                    "section"?: Database["public"]['Enums']["section_key"],"type"?: Database["public"]['Enums']["document_type"]
                  }
                  Relationships: [
                    
                  ]
                },"documents": {
                  Row: {
                    "archived_at": string | null,"created_at": string,"created_by": string | null,"description": string | null,"file_media_id": string,"grade": string | null,"id": string,"name": string,"published_at": string | null,"school_id": string,"school_year_id": string | null,"sort_order": number,"type": Database["public"]['Enums']["document_type"],"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"description"?: string | null,"file_media_id": string,"grade"?: string | null,"id"?: string,"name": string,"published_at"?: string | null,"school_id": string,"school_year_id"?: string | null,"sort_order"?: number,"type"?: Database["public"]['Enums']["document_type"],"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"description"?: string | null,"file_media_id"?: string,"grade"?: string | null,"id"?: string,"name"?: string,"published_at"?: string | null,"school_id"?: string,"school_year_id"?: string | null,"sort_order"?: number,"type"?: Database["public"]['Enums']["document_type"],"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "documents_file_media_id_fkey"
      columns: ["file_media_id"]
isOneToOne: false
      referencedRelation: "media"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "documents_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "documents_school_year_id_fkey"
      columns: ["school_year_id"]
isOneToOne: false
      referencedRelation: "current_school_year"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "documents_school_year_id_fkey"
      columns: ["school_year_id"]
isOneToOne: false
      referencedRelation: "school_years"
      referencedColumns: ["id"]
    }
                  ]
                },"draft_changes": {
                  Row: {
                    "base_value": Json | null,"created_at": string,"created_by": string,"draft_id": string,"field": string | null,"id": string,"new_value": Json | null,"old_value": Json | null,"op": Database["public"]['Enums']["change_op"],"published_in": number | null,"row_id": string,"school_id": string,"seq": number,"state": Database["public"]['Enums']["change_state"],"table_name": string,"apply_change": undefined | null,"merge_decision": string | null
                  }
                  ComputedFields: "apply_change" | "merge_decision"
                  Insert: {
                    "base_value"?: Json | null,"created_at"?: string,"created_by": string,"draft_id": string,"field"?: string | null,"id"?: string,"new_value"?: Json | null,"old_value"?: Json | null,"op": Database["public"]['Enums']["change_op"],"published_in"?: number | null,"row_id": string,"school_id": string,"seq": number,"state"?: Database["public"]['Enums']["change_state"],"table_name": string
                  }
                  Update: {
                    "base_value"?: Json | null,"created_at"?: string,"created_by"?: string,"draft_id"?: string,"field"?: string | null,"id"?: string,"new_value"?: Json | null,"old_value"?: Json | null,"op"?: Database["public"]['Enums']["change_op"],"published_in"?: number | null,"row_id"?: string,"school_id"?: string,"seq"?: number,"state"?: Database["public"]['Enums']["change_state"],"table_name"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "draft_changes_draft_id_fkey"
      columns: ["draft_id"]
isOneToOne: false
      referencedRelation: "drafts"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "draft_changes_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "draft_changes_table_name_fkey"
      columns: ["table_name"]
isOneToOne: false
      referencedRelation: "editable_tables"
      referencedColumns: ["table_name"]
    }
                  ]
                },"drafts": {
                  Row: {
                    "base_version": number,"created_at": string,"id": string,"lock_lost_reason": string | null,"number": number,"owner_id": string,"review_note": string | null,"school_id": string,"status": Database["public"]['Enums']["draft_status"],"submit_note": string | null,"submitted_at": string | null,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "base_version"?: number,"created_at"?: string,"id"?: string,"lock_lost_reason"?: string | null,"number": number,"owner_id": string,"review_note"?: string | null,"school_id": string,"status"?: Database["public"]['Enums']["draft_status"],"submit_note"?: string | null,"submitted_at"?: string | null,"updated_at"?: string
                  }
                  Update: {
                    "base_version"?: number,"created_at"?: string,"id"?: string,"lock_lost_reason"?: string | null,"number"?: number,"owner_id"?: string,"review_note"?: string | null,"school_id"?: string,"status"?: Database["public"]['Enums']["draft_status"],"submit_note"?: string | null,"submitted_at"?: string | null,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "drafts_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"edit_locks": {
                  Row: {
                    "acquired_at": string,"draft_id": string,"last_activity_at": string,"school_id": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "acquired_at"?: string,"draft_id": string,"last_activity_at"?: string,"school_id": string,"user_id": string
                  }
                  Update: {
                    "acquired_at"?: string,"draft_id"?: string,"last_activity_at"?: string,"school_id"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "edit_locks_draft_id_fkey"
      columns: ["draft_id"]
isOneToOne: false
      referencedRelation: "drafts"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "edit_locks_school_id_fkey"
      columns: ["school_id"]
isOneToOne: true
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"editable_field_overrides": {
                  Row: {
                    "field": string,"platform_only": boolean,"table_name": string
                  }
                  ComputedFields: never
                  Insert: {
                    "field": string,"platform_only"?: boolean,"table_name": string
                  }
                  Update: {
                    "field"?: string,"platform_only"?: boolean,"table_name"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "editable_field_overrides_table_name_fkey"
      columns: ["table_name"]
isOneToOne: false
      referencedRelation: "editable_tables"
      referencedColumns: ["table_name"]
    }
                  ]
                },"editable_tables": {
                  Row: {
                    "has_archive": boolean,"is_child": boolean,"key_column": string,"permission": Database["public"]['Enums']["permission_kind"],"section": Database["public"]['Enums']["section_key"] | null,"table_name": string
                  }
                  ComputedFields: never
                  Insert: {
                    "has_archive"?: boolean,"is_child"?: boolean,"key_column"?: string,"permission": Database["public"]['Enums']["permission_kind"],"section"?: Database["public"]['Enums']["section_key"] | null,"table_name": string
                  }
                  Update: {
                    "has_archive"?: boolean,"is_child"?: boolean,"key_column"?: string,"permission"?: Database["public"]['Enums']["permission_kind"],"section"?: Database["public"]['Enums']["section_key"] | null,"table_name"?: string
                  }
                  Relationships: [
                    
                  ]
                },"events": {
                  Row: {
                    "archived_at": string | null,"category": Database["public"]['Enums']["event_category"],"created_at": string,"created_by": string | null,"description_md": string | null,"document_media_id": string | null,"ends_at": string | null,"id": string,"image_media_id": string | null,"is_all_day": boolean,"is_hidden": boolean,"link_label": string | null,"link_url": string | null,"place": string | null,"published_at": string | null,"school_id": string,"sort_order": number,"starts_at": string,"team_id": string | null,"title": string,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "archived_at"?: string | null,"category"?: Database["public"]['Enums']["event_category"],"created_at"?: string,"created_by"?: string | null,"description_md"?: string | null,"document_media_id"?: string | null,"ends_at"?: string | null,"id"?: string,"image_media_id"?: string | null,"is_all_day"?: boolean,"is_hidden"?: boolean,"link_label"?: string | null,"link_url"?: string | null,"place"?: string | null,"published_at"?: string | null,"school_id": string,"sort_order"?: number,"starts_at": string,"team_id"?: string | null,"title": string,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "archived_at"?: string | null,"category"?: Database["public"]['Enums']["event_category"],"created_at"?: string,"created_by"?: string | null,"description_md"?: string | null,"document_media_id"?: string | null,"ends_at"?: string | null,"id"?: string,"image_media_id"?: string | null,"is_all_day"?: boolean,"is_hidden"?: boolean,"link_label"?: string | null,"link_url"?: string | null,"place"?: string | null,"published_at"?: string | null,"school_id"?: string,"sort_order"?: number,"starts_at"?: string,"team_id"?: string | null,"title"?: string,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "events_document_media_id_fkey"
      columns: ["document_media_id"]
isOneToOne: false
      referencedRelation: "media"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "events_image_media_id_fkey"
      columns: ["image_media_id"]
isOneToOne: false
      referencedRelation: "media"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "events_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "events_team_id_fkey"
      columns: ["team_id"]
isOneToOne: false
      referencedRelation: "teams"
      referencedColumns: ["id"]
    }
                  ]
                },"fees": {
                  Row: {
                    "amount_text": string,"archived_at": string | null,"created_at": string,"created_by": string | null,"id": string,"level": string,"note": string | null,"published_at": string | null,"school_id": string,"sort_order": number,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "amount_text": string,"archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"id"?: string,"level": string,"note"?: string | null,"published_at"?: string | null,"school_id": string,"sort_order"?: number,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "amount_text"?: string,"archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"id"?: string,"level"?: string,"note"?: string | null,"published_at"?: string | null,"school_id"?: string,"sort_order"?: number,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "fees_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"gallery_categories": {
                  Row: {
                    "archived_at": string | null,"created_at": string,"created_by": string | null,"id": string,"name": string,"published_at": string | null,"school_id": string,"sort_order": number,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"id"?: string,"name": string,"published_at"?: string | null,"school_id": string,"sort_order"?: number,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"id"?: string,"name"?: string,"published_at"?: string | null,"school_id"?: string,"sort_order"?: number,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "gallery_categories_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"gallery_photos": {
                  Row: {
                    "archived_at": string | null,"caption": string | null,"category_id": string | null,"created_at": string,"created_by": string | null,"home_sort_order": number | null,"id": string,"image_media_id": string,"published_at": string | null,"school_id": string,"school_year_id": string | null,"sort_order": number,"taken_on": string | null,"title": string | null,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "archived_at"?: string | null,"caption"?: string | null,"category_id"?: string | null,"created_at"?: string,"created_by"?: string | null,"home_sort_order"?: number | null,"id"?: string,"image_media_id": string,"published_at"?: string | null,"school_id": string,"school_year_id"?: string | null,"sort_order"?: number,"taken_on"?: string | null,"title"?: string | null,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "archived_at"?: string | null,"caption"?: string | null,"category_id"?: string | null,"created_at"?: string,"created_by"?: string | null,"home_sort_order"?: number | null,"id"?: string,"image_media_id"?: string,"published_at"?: string | null,"school_id"?: string,"school_year_id"?: string | null,"sort_order"?: number,"taken_on"?: string | null,"title"?: string | null,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "gallery_photos_category_id_fkey"
      columns: ["category_id"]
isOneToOne: false
      referencedRelation: "gallery_categories"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "gallery_photos_image_media_id_fkey"
      columns: ["image_media_id"]
isOneToOne: false
      referencedRelation: "media"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "gallery_photos_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "gallery_photos_school_year_id_fkey"
      columns: ["school_year_id"]
isOneToOne: false
      referencedRelation: "current_school_year"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "gallery_photos_school_year_id_fkey"
      columns: ["school_year_id"]
isOneToOne: false
      referencedRelation: "school_years"
      referencedColumns: ["id"]
    }
                  ]
                },"grades": {
                  Row: {
                    "archived_at": string | null,"created_at": string,"created_by": string | null,"description": string | null,"division_id": string,"id": string,"image_media_id": string | null,"published_at": string | null,"school_id": string,"show_on_site": boolean,"sort_order": number,"title": string,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"description"?: string | null,"division_id": string,"id"?: string,"image_media_id"?: string | null,"published_at"?: string | null,"school_id": string,"show_on_site"?: boolean,"sort_order"?: number,"title": string,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"description"?: string | null,"division_id"?: string,"id"?: string,"image_media_id"?: string | null,"published_at"?: string | null,"school_id"?: string,"show_on_site"?: boolean,"sort_order"?: number,"title"?: string,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "grades_division_id_fkey"
      columns: ["division_id"]
isOneToOne: false
      referencedRelation: "divisions"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "grades_image_media_id_fkey"
      columns: ["image_media_id"]
isOneToOne: false
      referencedRelation: "media"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "grades_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"history_items": {
                  Row: {
                    "archived_at": string | null,"body_md": string,"created_at": string,"created_by": string | null,"id": string,"published_at": string | null,"school_id": string,"sort_order": number,"updated_at": string,"updated_by": string | null,"year_label": string
                  }
                  ComputedFields: never
                  Insert: {
                    "archived_at"?: string | null,"body_md": string,"created_at"?: string,"created_by"?: string | null,"id"?: string,"published_at"?: string | null,"school_id": string,"sort_order"?: number,"updated_at"?: string,"updated_by"?: string | null,"year_label": string
                  }
                  Update: {
                    "archived_at"?: string | null,"body_md"?: string,"created_at"?: string,"created_by"?: string | null,"id"?: string,"published_at"?: string | null,"school_id"?: string,"sort_order"?: number,"updated_at"?: string,"updated_by"?: string | null,"year_label"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "history_items_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"honours": {
                  Row: {
                    "archived_at": string | null,"created_at": string,"created_by": string | null,"description": string | null,"id": string,"image_media_id": string | null,"is_featured": boolean,"published_at": string | null,"school_id": string,"sort_order": number,"team_id": string | null,"title": string,"updated_at": string,"updated_by": string | null,"year_label": string
                  }
                  ComputedFields: never
                  Insert: {
                    "archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"description"?: string | null,"id"?: string,"image_media_id"?: string | null,"is_featured"?: boolean,"published_at"?: string | null,"school_id": string,"sort_order"?: number,"team_id"?: string | null,"title": string,"updated_at"?: string,"updated_by"?: string | null,"year_label": string
                  }
                  Update: {
                    "archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"description"?: string | null,"id"?: string,"image_media_id"?: string | null,"is_featured"?: boolean,"published_at"?: string | null,"school_id"?: string,"sort_order"?: number,"team_id"?: string | null,"title"?: string,"updated_at"?: string,"updated_by"?: string | null,"year_label"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "honours_image_media_id_fkey"
      columns: ["image_media_id"]
isOneToOne: false
      referencedRelation: "media"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "honours_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "honours_team_id_fkey"
      columns: ["team_id"]
isOneToOne: false
      referencedRelation: "teams"
      referencedColumns: ["id"]
    }
                  ]
                },"invitations": {
                  Row: {
                    "accepted_at": string | null,"created_at": string,"email": string,"expires_at": string,"id": string,"invited_by": string,"role": Database["public"]['Enums']["member_role"],"school_id": string,"sections": (Database["public"]['Enums']["section_key"])[]
                  }
                  ComputedFields: never
                  Insert: {
                    "accepted_at"?: string | null,"created_at"?: string,"email": string,"expires_at"?: string,"id"?: string,"invited_by": string,"role": Database["public"]['Enums']["member_role"],"school_id": string,"sections"?: (Database["public"]['Enums']["section_key"])[]
                  }
                  Update: {
                    "accepted_at"?: string | null,"created_at"?: string,"email"?: string,"expires_at"?: string,"id"?: string,"invited_by"?: string,"role"?: Database["public"]['Enums']["member_role"],"school_id"?: string,"sections"?: (Database["public"]['Enums']["section_key"])[]
                  }
                  Relationships: [
                    {
      foreignKeyName: "invitations_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"lunch_days": {
                  Row: {
                    "id": string,"is_no_lunch": boolean,"note": string | null,"school_id": string,"week_id": string,"weekday": number
                  }
                  ComputedFields: never
                  Insert: {
                    "id"?: string,"is_no_lunch"?: boolean,"note"?: string | null,"school_id": string,"week_id": string,"weekday": number
                  }
                  Update: {
                    "id"?: string,"is_no_lunch"?: boolean,"note"?: string | null,"school_id"?: string,"week_id"?: string,"weekday"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "lunch_days_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "lunch_days_week_id_fkey"
      columns: ["week_id"]
isOneToOne: false
      referencedRelation: "lunch_weeks"
      referencedColumns: ["id"]
    }
                  ]
                },"lunch_items": {
                  Row: {
                    "day_id": string,"description": string | null,"dietary_tags": (string)[],"id": string,"image_media_id": string | null,"is_special": boolean,"kind": Database["public"]['Enums']["lunch_item_kind"],"name": string,"price": number | null,"school_id": string,"sort_order": number
                  }
                  ComputedFields: never
                  Insert: {
                    "day_id": string,"description"?: string | null,"dietary_tags"?: (string)[],"id"?: string,"image_media_id"?: string | null,"is_special"?: boolean,"kind"?: Database["public"]['Enums']["lunch_item_kind"],"name": string,"price"?: number | null,"school_id": string,"sort_order"?: number
                  }
                  Update: {
                    "day_id"?: string,"description"?: string | null,"dietary_tags"?: (string)[],"id"?: string,"image_media_id"?: string | null,"is_special"?: boolean,"kind"?: Database["public"]['Enums']["lunch_item_kind"],"name"?: string,"price"?: number | null,"school_id"?: string,"sort_order"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "lunch_items_day_id_fkey"
      columns: ["day_id"]
isOneToOne: false
      referencedRelation: "lunch_days"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "lunch_items_image_media_id_fkey"
      columns: ["image_media_id"]
isOneToOne: false
      referencedRelation: "media"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "lunch_items_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"lunch_weeks": {
                  Row: {
                    "archived_at": string | null,"copied_from_week_id": string | null,"created_at": string,"created_by": string | null,"id": string,"notes_md": string | null,"published_at": string | null,"school_id": string,"sort_order": number,"title": string | null,"updated_at": string,"updated_by": string | null,"week_start": string
                  }
                  ComputedFields: never
                  Insert: {
                    "archived_at"?: string | null,"copied_from_week_id"?: string | null,"created_at"?: string,"created_by"?: string | null,"id"?: string,"notes_md"?: string | null,"published_at"?: string | null,"school_id": string,"sort_order"?: number,"title"?: string | null,"updated_at"?: string,"updated_by"?: string | null,"week_start": string
                  }
                  Update: {
                    "archived_at"?: string | null,"copied_from_week_id"?: string | null,"created_at"?: string,"created_by"?: string | null,"id"?: string,"notes_md"?: string | null,"published_at"?: string | null,"school_id"?: string,"sort_order"?: number,"title"?: string | null,"updated_at"?: string,"updated_by"?: string | null,"week_start"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "lunch_weeks_copied_from_week_id_fkey"
      columns: ["copied_from_week_id"]
isOneToOne: false
      referencedRelation: "lunch_weeks"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "lunch_weeks_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"media": {
                  Row: {
                    "alt_pending": boolean,"alt_text": string | null,"bucket": Database["public"]['Enums']["media_bucket"],"created_at": string,"focal_point": string | null,"height": number | null,"id": string,"is_decorative": boolean,"mime_type": string,"path": string,"school_id": string,"size_bytes": number,"updated_at": string,"uploaded_by": string,"width": number | null
                  }
                  ComputedFields: never
                  Insert: {
                    "alt_pending"?: boolean,"alt_text"?: string | null,"bucket": Database["public"]['Enums']["media_bucket"],"created_at"?: string,"focal_point"?: string | null,"height"?: number | null,"id"?: string,"is_decorative"?: boolean,"mime_type": string,"path": string,"school_id": string,"size_bytes": number,"updated_at"?: string,"uploaded_by"?: string,"width"?: number | null
                  }
                  Update: {
                    "alt_pending"?: boolean,"alt_text"?: string | null,"bucket"?: Database["public"]['Enums']["media_bucket"],"created_at"?: string,"focal_point"?: string | null,"height"?: number | null,"id"?: string,"is_decorative"?: boolean,"mime_type"?: string,"path"?: string,"school_id"?: string,"size_bytes"?: number,"updated_at"?: string,"uploaded_by"?: string,"width"?: number | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "media_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"media_cleanup": {
                  Row: {
                    "media_id": string,"queued_at": string,"school_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "media_id": string,"queued_at"?: string,"school_id": string
                  }
                  Update: {
                    "media_id"?: string,"queued_at"?: string,"school_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "media_cleanup_media_id_fkey"
      columns: ["media_id"]
isOneToOne: true
      referencedRelation: "media"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "media_cleanup_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"member_sections": {
                  Row: {
                    "member_id": string,"section": Database["public"]['Enums']["section_key"]
                  }
                  ComputedFields: never
                  Insert: {
                    "member_id": string,"section": Database["public"]['Enums']["section_key"]
                  }
                  Update: {
                    "member_id"?: string,"section"?: Database["public"]['Enums']["section_key"]
                  }
                  Relationships: [
                    {
      foreignKeyName: "member_sections_member_id_fkey"
      columns: ["member_id"]
isOneToOne: false
      referencedRelation: "school_members"
      referencedColumns: ["id"]
    }
                  ]
                },"messages": {
                  Row: {
                    "body": string,"created_at": string,"email": string,"id": string,"ip_hash": string | null,"name": string,"phone": string | null,"read_at": string | null,"school_id": string,"topic": string,"was_emailed": boolean
                  }
                  ComputedFields: never
                  Insert: {
                    "body": string,"created_at"?: string,"email": string,"id"?: string,"ip_hash"?: string | null,"name": string,"phone"?: string | null,"read_at"?: string | null,"school_id": string,"topic": string,"was_emailed"?: boolean
                  }
                  Update: {
                    "body"?: string,"created_at"?: string,"email"?: string,"id"?: string,"ip_hash"?: string | null,"name"?: string,"phone"?: string | null,"read_at"?: string | null,"school_id"?: string,"topic"?: string,"was_emailed"?: boolean
                  }
                  Relationships: [
                    {
      foreignKeyName: "messages_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"payment_methods": {
                  Row: {
                    "archived_at": string | null,"created_at": string,"created_by": string | null,"details": string,"id": string,"published_at": string | null,"school_id": string,"sort_order": number,"title": string,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"details": string,"id"?: string,"published_at"?: string | null,"school_id": string,"sort_order"?: number,"title": string,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"details"?: string,"id"?: string,"published_at"?: string | null,"school_id"?: string,"sort_order"?: number,"title"?: string,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "payment_methods_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"people": {
                  Row: {
                    "archived_at": string | null,"bio_md": string | null,"category": Database["public"]['Enums']["person_category"],"consent_note": string | null,"consent_recorded_at": string | null,"consent_recorded_by": string | null,"created_at": string,"created_by": string | null,"display_title": string | null,"division_id": string | null,"full_name": string,"gender": Database["public"]['Enums']["person_gender"],"honorific": string | null,"id": string,"image_media_id": string | null,"is_plural": boolean,"published_at": string | null,"role": Database["public"]['Enums']["person_role"],"school_id": string,"school_year_id": string | null,"show_on_site": boolean,"sort_order": number,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "archived_at"?: string | null,"bio_md"?: string | null,"category": Database["public"]['Enums']["person_category"],"consent_note"?: string | null,"consent_recorded_at"?: string | null,"consent_recorded_by"?: string | null,"created_at"?: string,"created_by"?: string | null,"display_title"?: string | null,"division_id"?: string | null,"full_name": string,"gender"?: Database["public"]['Enums']["person_gender"],"honorific"?: string | null,"id"?: string,"image_media_id"?: string | null,"is_plural"?: boolean,"published_at"?: string | null,"role": Database["public"]['Enums']["person_role"],"school_id": string,"school_year_id"?: string | null,"show_on_site"?: boolean,"sort_order"?: number,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "archived_at"?: string | null,"bio_md"?: string | null,"category"?: Database["public"]['Enums']["person_category"],"consent_note"?: string | null,"consent_recorded_at"?: string | null,"consent_recorded_by"?: string | null,"created_at"?: string,"created_by"?: string | null,"display_title"?: string | null,"division_id"?: string | null,"full_name"?: string,"gender"?: Database["public"]['Enums']["person_gender"],"honorific"?: string | null,"id"?: string,"image_media_id"?: string | null,"is_plural"?: boolean,"published_at"?: string | null,"role"?: Database["public"]['Enums']["person_role"],"school_id"?: string,"school_year_id"?: string | null,"show_on_site"?: boolean,"sort_order"?: number,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "people_division_id_fkey"
      columns: ["division_id"]
isOneToOne: false
      referencedRelation: "divisions"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "people_image_media_id_fkey"
      columns: ["image_media_id"]
isOneToOne: false
      referencedRelation: "media"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "people_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "people_school_year_id_fkey"
      columns: ["school_year_id"]
isOneToOne: false
      referencedRelation: "current_school_year"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "people_school_year_id_fkey"
      columns: ["school_year_id"]
isOneToOne: false
      referencedRelation: "school_years"
      referencedColumns: ["id"]
    }
                  ]
                },"person_courses": {
                  Row: {
                    "course_id": string,"id": string,"person_id": string,"school_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "course_id": string,"id"?: string,"person_id": string,"school_id": string
                  }
                  Update: {
                    "course_id"?: string,"id"?: string,"person_id"?: string,"school_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "person_courses_course_id_fkey"
      columns: ["course_id"]
isOneToOne: false
      referencedRelation: "courses"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "person_courses_person_id_fkey"
      columns: ["person_id"]
isOneToOne: false
      referencedRelation: "people"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "person_courses_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"platform_admins": {
                  Row: {
                    "user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "user_id": string
                  }
                  Update: {
                    "user_id"?: string
                  }
                  Relationships: [
                    
                  ]
                },"platform_status": {
                  Row: {
                    "key": string,"updated_at": string,"value": NonNullable<Json>
                  }
                  ComputedFields: never
                  Insert: {
                    "key": string,"updated_at"?: string,"value": NonNullable<Json>
                  }
                  Update: {
                    "key"?: string,"updated_at"?: string,"value"?: NonNullable<Json>
                  }
                  Relationships: [
                    
                  ]
                },"principles": {
                  Row: {
                    "archived_at": string | null,"body_md": string,"created_at": string,"created_by": string | null,"id": string,"published_at": string | null,"school_id": string,"sort_order": number,"title": string,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "archived_at"?: string | null,"body_md": string,"created_at"?: string,"created_by"?: string | null,"id"?: string,"published_at"?: string | null,"school_id": string,"sort_order"?: number,"title": string,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "archived_at"?: string | null,"body_md"?: string,"created_at"?: string,"created_by"?: string | null,"id"?: string,"published_at"?: string | null,"school_id"?: string,"sort_order"?: number,"title"?: string,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "principles_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"profiles": {
                  Row: {
                    "created_at": string,"email": string,"full_name": string | null,"updated_at": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"email": string,"full_name"?: string | null,"updated_at"?: string,"user_id": string
                  }
                  Update: {
                    "created_at"?: string,"email"?: string,"full_name"?: string | null,"updated_at"?: string,"user_id"?: string
                  }
                  Relationships: [
                    
                  ]
                },"rebuild_state": {
                  Row: {
                    "consecutive_failures": number,"last_fired_at": string | null,"last_status": number | null,"pending": boolean,"requested_at": string | null,"school_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "consecutive_failures"?: number,"last_fired_at"?: string | null,"last_status"?: number | null,"pending"?: boolean,"requested_at"?: string | null,"school_id": string
                  }
                  Update: {
                    "consecutive_failures"?: number,"last_fired_at"?: string | null,"last_status"?: number | null,"pending"?: boolean,"requested_at"?: string | null,"school_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "rebuild_state_school_id_fkey"
      columns: ["school_id"]
isOneToOne: true
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"required_documents": {
                  Row: {
                    "archived_at": string | null,"created_at": string,"created_by": string | null,"id": string,"label": string,"note": string | null,"published_at": string | null,"school_id": string,"sort_order": number,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"id"?: string,"label": string,"note"?: string | null,"published_at"?: string | null,"school_id": string,"sort_order"?: number,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"id"?: string,"label"?: string,"note"?: string | null,"published_at"?: string | null,"school_id"?: string,"sort_order"?: number,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "required_documents_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"school_branding": {
                  Row: {
                    "brand_accent": string | null,"brand_primary": string,"crest_media_id": string | null,"school_id": string,"share_image_media_id": string | null,"theme_overrides": NonNullable<Json>,"theme_tokens": NonNullable<Json>,"updated_at": string,"updated_by": string | null,"wordmark_line1": string,"wordmark_line2": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "brand_accent"?: string | null,"brand_primary": string,"crest_media_id"?: string | null,"school_id": string,"share_image_media_id"?: string | null,"theme_overrides"?: NonNullable<Json>,"theme_tokens"?: NonNullable<Json>,"updated_at"?: string,"updated_by"?: string | null,"wordmark_line1": string,"wordmark_line2"?: string | null
                  }
                  Update: {
                    "brand_accent"?: string | null,"brand_primary"?: string,"crest_media_id"?: string | null,"school_id"?: string,"share_image_media_id"?: string | null,"theme_overrides"?: NonNullable<Json>,"theme_tokens"?: NonNullable<Json>,"updated_at"?: string,"updated_by"?: string | null,"wordmark_line1"?: string,"wordmark_line2"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "school_branding_crest_media_id_fkey"
      columns: ["crest_media_id"]
isOneToOne: false
      referencedRelation: "media"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "school_branding_school_id_fkey"
      columns: ["school_id"]
isOneToOne: true
      referencedRelation: "schools"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "school_branding_share_image_media_id_fkey"
      columns: ["share_image_media_id"]
isOneToOne: false
      referencedRelation: "media"
      referencedColumns: ["id"]
    }
                  ]
                },"school_domains": {
                  Row: {
                    "hostname": string,"is_primary": boolean,"school_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "hostname": string,"is_primary"?: boolean,"school_id": string
                  }
                  Update: {
                    "hostname"?: string,"is_primary"?: boolean,"school_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "school_domains_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"school_members": {
                  Row: {
                    "created_at": string,"id": string,"is_active": boolean,"role": Database["public"]['Enums']["member_role"],"school_id": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"id"?: string,"is_active"?: boolean,"role"?: Database["public"]['Enums']["member_role"],"school_id": string,"user_id": string
                  }
                  Update: {
                    "created_at"?: string,"id"?: string,"is_active"?: boolean,"role"?: Database["public"]['Enums']["member_role"],"school_id"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "school_members_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"school_profiles": {
                  Row: {
                    "address": string | null,"admissions_year_label": string | null,"athletics_name": string | null,"athletics_requirements_md": string | null,"bank_account_name": string | null,"bank_account_number": string | null,"bank_branch": string | null,"bank_branch_code": string | null,"bank_code": string | null,"bank_name": string | null,"business_office_email": string | null,"business_office_hours": string | null,"contact_topics": (string)[],"email": string | null,"facebook_url": string | null,"map_embed_url": string | null,"motto": string | null,"office_hours": string | null,"parent_portal_url": string | null,"phone": string | null,"school_id": string,"show_athletics_requirements": boolean,"tagline": string | null,"teacher_portal_url": string | null,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "address"?: string | null,"admissions_year_label"?: string | null,"athletics_name"?: string | null,"athletics_requirements_md"?: string | null,"bank_account_name"?: string | null,"bank_account_number"?: string | null,"bank_branch"?: string | null,"bank_branch_code"?: string | null,"bank_code"?: string | null,"bank_name"?: string | null,"business_office_email"?: string | null,"business_office_hours"?: string | null,"contact_topics"?: (string)[],"email"?: string | null,"facebook_url"?: string | null,"map_embed_url"?: string | null,"motto"?: string | null,"office_hours"?: string | null,"parent_portal_url"?: string | null,"phone"?: string | null,"school_id": string,"show_athletics_requirements"?: boolean,"tagline"?: string | null,"teacher_portal_url"?: string | null,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "address"?: string | null,"admissions_year_label"?: string | null,"athletics_name"?: string | null,"athletics_requirements_md"?: string | null,"bank_account_name"?: string | null,"bank_account_number"?: string | null,"bank_branch"?: string | null,"bank_branch_code"?: string | null,"bank_code"?: string | null,"bank_name"?: string | null,"business_office_email"?: string | null,"business_office_hours"?: string | null,"contact_topics"?: (string)[],"email"?: string | null,"facebook_url"?: string | null,"map_embed_url"?: string | null,"motto"?: string | null,"office_hours"?: string | null,"parent_portal_url"?: string | null,"phone"?: string | null,"school_id"?: string,"show_athletics_requirements"?: boolean,"tagline"?: string | null,"teacher_portal_url"?: string | null,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "school_profiles_school_id_fkey"
      columns: ["school_id"]
isOneToOne: true
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"school_years": {
                  Row: {
                    "archived_at": string | null,"created_at": string,"created_by": string | null,"ends_on": string,"hero_media_id": string | null,"id": string,"is_current": boolean,"label": string,"published_at": string | null,"school_id": string,"sort_order": number,"starts_on": string,"theme_reference": string | null,"theme_text": string | null,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"ends_on": string,"hero_media_id"?: string | null,"id"?: string,"is_current"?: boolean,"label": string,"published_at"?: string | null,"school_id": string,"sort_order"?: number,"starts_on": string,"theme_reference"?: string | null,"theme_text"?: string | null,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"ends_on"?: string,"hero_media_id"?: string | null,"id"?: string,"is_current"?: boolean,"label"?: string,"published_at"?: string | null,"school_id"?: string,"sort_order"?: number,"starts_on"?: string,"theme_reference"?: string | null,"theme_text"?: string | null,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "school_years_hero_media_id_fkey"
      columns: ["hero_media_id"]
isOneToOne: false
      referencedRelation: "media"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "school_years_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"schools": {
                  Row: {
                    "created_at": string,"id": string,"is_active": boolean,"name": string,"plan": Database["public"]['Enums']["school_plan"],"short_name": string,"slug": string,"timezone": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"id"?: string,"is_active"?: boolean,"name": string,"plan"?: Database["public"]['Enums']["school_plan"],"short_name": string,"slug": string,"timezone"?: string,"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"id"?: string,"is_active"?: boolean,"name"?: string,"plan"?: Database["public"]['Enums']["school_plan"],"short_name"?: string,"slug"?: string,"timezone"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"site_versions": {
                  Row: {
                    "change_count": number,"draft_id": string,"published_at": string,"published_by": string,"school_id": string,"version": number
                  }
                  ComputedFields: never
                  Insert: {
                    "change_count": number,"draft_id": string,"published_at"?: string,"published_by": string,"school_id": string,"version": number
                  }
                  Update: {
                    "change_count"?: number,"draft_id"?: string,"published_at"?: string,"published_by"?: string,"school_id"?: string,"version"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "site_versions_draft_id_fkey"
      columns: ["draft_id"]
isOneToOne: false
      referencedRelation: "drafts"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "site_versions_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"teams": {
                  Row: {
                    "archived_at": string | null,"coach_name": string | null,"coach_person_id": string | null,"created_at": string,"created_by": string | null,"groups_text": string | null,"id": string,"image_media_id": string | null,"name": string,"published_at": string | null,"school_id": string,"sort_order": number,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "archived_at"?: string | null,"coach_name"?: string | null,"coach_person_id"?: string | null,"created_at"?: string,"created_by"?: string | null,"groups_text"?: string | null,"id"?: string,"image_media_id"?: string | null,"name": string,"published_at"?: string | null,"school_id": string,"sort_order"?: number,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "archived_at"?: string | null,"coach_name"?: string | null,"coach_person_id"?: string | null,"created_at"?: string,"created_by"?: string | null,"groups_text"?: string | null,"id"?: string,"image_media_id"?: string | null,"name"?: string,"published_at"?: string | null,"school_id"?: string,"sort_order"?: number,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "teams_coach_person_id_fkey"
      columns: ["coach_person_id"]
isOneToOne: false
      referencedRelation: "people"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "teams_image_media_id_fkey"
      columns: ["image_media_id"]
isOneToOne: false
      referencedRelation: "media"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "teams_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"terms": {
                  Row: {
                    "archived_at": string | null,"created_at": string,"created_by": string | null,"ends_on": string | null,"id": string,"midterm_note": string | null,"name": string,"published_at": string | null,"school_id": string,"school_year_id": string,"sort_order": number,"starts_on": string | null,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"ends_on"?: string | null,"id"?: string,"midterm_note"?: string | null,"name": string,"published_at"?: string | null,"school_id": string,"school_year_id": string,"sort_order"?: number,"starts_on"?: string | null,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"ends_on"?: string | null,"id"?: string,"midterm_note"?: string | null,"name"?: string,"published_at"?: string | null,"school_id"?: string,"school_year_id"?: string,"sort_order"?: number,"starts_on"?: string | null,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "terms_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "terms_school_year_id_fkey"
      columns: ["school_year_id"]
isOneToOne: false
      referencedRelation: "current_school_year"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "terms_school_year_id_fkey"
      columns: ["school_year_id"]
isOneToOne: false
      referencedRelation: "school_years"
      referencedColumns: ["id"]
    }
                  ]
                },"timetable_schedules": {
                  Row: {
                    "archived_at": string | null,"created_at": string,"created_by": string | null,"heading": string,"id": string,"published_at": string | null,"school_id": string,"sort_order": number,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"heading": string,"id"?: string,"published_at"?: string | null,"school_id": string,"sort_order"?: number,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"heading"?: string,"id"?: string,"published_at"?: string | null,"school_id"?: string,"sort_order"?: number,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "timetable_schedules_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"timetable_slots": {
                  Row: {
                    "activity": string,"archived_at": string | null,"created_at": string,"created_by": string | null,"id": string,"published_at": string | null,"schedule_id": string,"school_id": string,"sort_order": number,"time_text": string,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "activity": string,"archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"id"?: string,"published_at"?: string | null,"schedule_id": string,"school_id": string,"sort_order"?: number,"time_text": string,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "activity"?: string,"archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"id"?: string,"published_at"?: string | null,"schedule_id"?: string,"school_id"?: string,"sort_order"?: number,"time_text"?: string,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "timetable_slots_schedule_id_fkey"
      columns: ["schedule_id"]
isOneToOne: false
      referencedRelation: "timetable_schedules"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "timetable_slots_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"uniform_groups": {
                  Row: {
                    "archived_at": string | null,"created_at": string,"created_by": string | null,"id": string,"label": string,"published_at": string | null,"rules_md": string | null,"school_id": string,"sort_order": number,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"id"?: string,"label": string,"published_at"?: string | null,"rules_md"?: string | null,"school_id": string,"sort_order"?: number,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "archived_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"id"?: string,"label"?: string,"published_at"?: string | null,"rules_md"?: string | null,"school_id"?: string,"sort_order"?: number,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "uniform_groups_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                },"uniform_options": {
                  Row: {
                    "caption": string,"group_id": string,"id": string,"image_media_id": string | null,"school_id": string,"sort_order": number
                  }
                  ComputedFields: never
                  Insert: {
                    "caption": string,"group_id": string,"id"?: string,"image_media_id"?: string | null,"school_id": string,"sort_order"?: number
                  }
                  Update: {
                    "caption"?: string,"group_id"?: string,"id"?: string,"image_media_id"?: string | null,"school_id"?: string,"sort_order"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "uniform_options_group_id_fkey"
      columns: ["group_id"]
isOneToOne: false
      referencedRelation: "uniform_groups"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "uniform_options_image_media_id_fkey"
      columns: ["image_media_id"]
isOneToOne: false
      referencedRelation: "media"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "uniform_options_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                }
          }
          Views: {
            "current_school_year": {
                  Row: {
                    "archived_at": string | null,"created_at": string,"created_by": string | null,"ends_on": string,"hero_media_id": string | null,"id": string,"is_current": boolean,"label": string,"published_at": string | null,"school_id": string,"sort_order": number,"starts_on": string,"theme_reference": string | null,"theme_text": string | null,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                           "archived_at"?: string | null,"created_at"?: string | null,"created_by"?: string | null,"ends_on"?: string | null,"hero_media_id"?: string | null,"id"?: string | null,"is_current"?: boolean | null,"label"?: string | null,"published_at"?: string | null,"school_id"?: string | null,"sort_order"?: number | null,"starts_on"?: string | null,"theme_reference"?: string | null,"theme_text"?: string | null,"updated_at"?: string | null,"updated_by"?: string | null
                         }
                        Update: {
                           "archived_at"?: string | null,"created_at"?: string | null,"created_by"?: string | null,"ends_on"?: string | null,"hero_media_id"?: string | null,"id"?: string | null,"is_current"?: boolean | null,"label"?: string | null,"published_at"?: string | null,"school_id"?: string | null,"sort_order"?: number | null,"starts_on"?: string | null,"theme_reference"?: string | null,"theme_text"?: string | null,"updated_at"?: string | null,"updated_by"?: string | null
                         }
                        Relationships: [
                    {
      foreignKeyName: "school_years_hero_media_id_fkey"
      columns: ["hero_media_id"]
isOneToOne: false
      referencedRelation: "media"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "school_years_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["id"]
    }
                  ]
                }
          }
          Functions: {
            "acquire_edit_lock":
{ Args: { "p_draft": string,"p_school": string }; Returns: undefined
                           },
"acquire_lock":
{ Args: { "p_school": string }; Returns: string
                           },
"add_member":
{ Args: { "p_role": Database["public"]['Enums']["member_role"],"p_school": string,"p_sections": (Database["public"]['Enums']["section_key"])[],"p_user": string }; Returns: string
                           },
"announcement_default_expiry_days":
{ Args: Record<PropertyKey, never>; Returns: number
                           },
"apply_change":
{ Args: { "c": Omit<Database["public"]['Tables']["draft_changes"]['Row'], Database["public"]['Tables']["draft_changes"]['ComputedFields']> }; Returns: undefined
                           },
"apply_child_policies":
{ Args: { "p_section": Database["public"]['Enums']["section_key"],"p_table": unknown }; Returns: undefined
                           },
"apply_content_policies":
{ Args: { "p_section": Database["public"]['Enums']["section_key"],"p_table": unknown }; Returns: undefined
                           },
"apply_singleton_policies":
{ Args: { "p_section"?: Database["public"]['Enums']["section_key"],"p_table": unknown }; Returns: undefined
                           },
"assert_can_change":
{ Args: { "p_field": string,"p_op": Database["public"]['Enums']["change_op"],"p_row_id": string,"p_school": string,"p_table": string,"p_value"?: Json }; Returns: undefined
                           },
"assert_owner_holds_lock":
{ Args: { "p_draft": string }; Returns: undefined
                           },
"assert_value_castable":
{ Args: { "p_field": string,"p_op": Database["public"]['Enums']["change_op"],"p_table": string,"p_value": Json }; Returns: undefined
                           },
"call_trigger_rebuild":
{ Args: { "p_mode": string }; Returns: undefined
                           },
"can_edit":
{ Args: { "p_school": string,"p_section": Database["public"]['Enums']["section_key"] }; Returns: boolean
                           },
"can_edit_any":
{ Args: { "p_school": string }; Returns: boolean
                           },
"can_publish":
{ Args: { "p_school": string }; Returns: boolean
                           },
"column_exists":
{ Args: { "p_column": string,"p_table": string }; Returns: boolean
                           },
"contact_abuse_counts":
{ Args: { "p_body": string,"p_email": string,"p_ip_hash": string,"p_school": string }; Returns: Json
                           },
"contact_recent_count":
{ Args: { "p_ip_hash": string,"p_school": string }; Returns: number
                           },
"copy_lunch_week_to_draft":
{ Args: { "p_source": string,"p_target_monday": string }; Returns: string
                           },
"create_school":
{ Args: { "p_brand_accent": string,"p_brand_primary": string,"p_hostname": string,"p_name": string,"p_plan": Database["public"]['Enums']["school_plan"],"p_short_name": string,"p_slug": string,"p_theme_tokens": Json,"p_timezone": string,"p_wordmark_line1": string,"p_wordmark_line2": string,"p_year_ends_on": string,"p_year_label": string,"p_year_starts_on": string }; Returns: string
                           },
"current_actor":
{ Args: Record<PropertyKey, never>; Returns: string
                           },
"delete_message":
{ Args: { "p_id": string }; Returns: undefined
                           },
"denylisted_fields":
{ Args: { "p_table": string }; Returns: (string)[]
                           },
"discard_draft":
{ Args: { "p_draft": string }; Returns: undefined
                           },
"dismiss_review_note":
{ Args: { "p_draft": string }; Returns: undefined
                           },
"division_max_depth":
{ Args: Record<PropertyKey, never>; Returns: number
                           },
"edit_lock_ttl_minutes":
{ Args: Record<PropertyKey, never>; Returns: number
                           },
"effective_value":
{ Args: { "p_draft": string,"p_field": string,"p_row_id": string,"p_table": string }; Returns: Json
                           },
"end_user_sessions":
{ Args: { "p_user": string }; Returns: undefined
                           },
"event_is_past":
{ Args: { "p_all_day": boolean,"p_ends_at": string,"p_starts_at": string,"p_tz": string }; Returns: boolean
                           },
"find_user_by_email":
{ Args: { "p_email": string }; Returns: string
                           },
"finish_media_cleanup":
{ Args: { "p_media": (string)[],"p_school": string }; Returns: number
                           },
"fold_updates_into_create":
{ Args: { "p_create": Omit<Database["public"]['Tables']["draft_changes"]['Row'], Database["public"]['Tables']["draft_changes"]['ComputedFields']>,"p_selected": (string)[] }; Returns: Json
                           },
"gallery_home_pin_limit":
{ Args: Record<PropertyKey, never>; Returns: number
                           },
"get_lock_status":
{ Args: { "p_school": string }; Returns: Json
                           },
"has_role":
{ Args: { "p_roles": (Database["public"]['Enums']["member_role"])[],"p_school": string }; Returns: boolean
                           },
"is_member":
{ Args: { "p_school": string }; Returns: boolean
                           },
"is_platform_admin":
{ Args: Record<PropertyKey, never>; Returns: boolean
                           },
"link_dependencies":
{ Args: { "p_change": string }; Returns: undefined
                           },
"list_school_users":
{ Args: { "p_school": string }; Returns: {
              "email": string,"full_name": string,"invitation_id": string,"invite_expires_at": string,"invited_at": string,"invited_by_name": string,"last_sign_in_at": string,"member_id": string,"role": Database["public"]['Enums']["member_role"],"sections": (Database["public"]['Enums']["section_key"])[],"status": Database["public"]['Enums']["school_user_status"],"user_id": string
            }[]
                           },
"live_row_exists":
{ Args: { "p_row_id": string,"p_school": string,"p_table": string }; Returns: boolean
                           },
"live_value":
{ Args: { "p_field": string,"p_row_id": string,"p_school": string,"p_table": string }; Returns: Json
                           },
"lunch_caller_draft":
{ Args: { "p_school": string }; Returns: string
                           },
"lunch_effective_row":
{ Args: { "p_base": Json,"p_draft": string,"p_row_id": string,"p_table": string }; Returns: Json
                           },
"lunch_repeat_max_weeks":
{ Args: Record<PropertyKey, never>; Returns: number
                           },
"lunch_source_week":
{ Args: { "p_source": string }; Returns: Json
                           },
"lunch_week_copy_changes":
{ Args: { "p_source_week": Json,"p_target_monday": string }; Returns: Json
                           },
"lunch_week_exists":
{ Args: { "p_draft": string,"p_monday": string,"p_school": string }; Returns: boolean
                           },
"mark_message_read":
{ Args: { "p_id": string }; Returns: undefined
                           },
"mark_message_unread":
{ Args: { "p_id": string }; Returns: undefined
                           },
"media_cleanup_pending":
{ Args: { "p_school": string }; Returns: {
              "bucket": Database["public"]['Enums']["media_bucket"],"media_id": string,"path": string
            }[]
                           },
"media_is_referenced":
{ Args: { "p_media": string }; Returns: boolean
                           },
"merge_decision":
{ Args: { "p_change": Omit<Database["public"]['Tables']["draft_changes"]['Row'], Database["public"]['Tables']["draft_changes"]['ComputedFields']> }; Returns: string
                           },
"merge_open_drafts":
{ Args: { "p_published_draft": string,"p_school": string }; Returns: Json
                           },
"message_retention_months":
{ Args: Record<PropertyKey, never>; Returns: number
                           },
"next_seq":
{ Args: { "p_draft": string }; Returns: number
                           },
"open_draft_for_caller":
{ Args: { "p_school": string }; Returns: string
                           },
"orphan_media":
{ Args: { "p_school"?: string }; Returns: {
              "created_at": string,"media_id": string,"path": string,"school_id": string,"size_bytes": number
            }[]
                           },
"orphan_media_grace_days":
{ Args: Record<PropertyKey, never>; Returns: number
                           },
"platform_health":
{ Args: Record<PropertyKey, never>; Returns: Json
                           },
"platform_school_overview":
{ Args: Record<PropertyKey, never>; Returns: {
              "bytes_used": number,"is_active": boolean,"last_publish_at": string,"member_count": number,"name": string,"plan": Database["public"]['Enums']["school_plan"],"primary_hostname": string,"school_id": string,"slug": string
            }[]
                           },
"preview_school_year_rollover":
{ Args: { "p_options": Json,"p_school": string }; Returns: Json
                           },
"publish_changes":
{ Args: { "p_change_ids": (string)[],"p_draft": string,"p_dry_run"?: boolean }; Returns: Json
                           },
"purge_old_messages":
{ Args: Record<PropertyKey, never>; Returns: number
                           },
"purge_undone_changes":
{ Args: Record<PropertyKey, never>; Returns: number
                           },
"rebuild_claim_all":
{ Args: Record<PropertyKey, never>; Returns: string[]
                           },
"rebuild_claim_due":
{ Args: { "p_quiet_minutes": number }; Returns: string[]
                           },
"rebuild_record_result":
{ Args: { "p_schools": (string)[],"p_status": number }; Returns: undefined
                           },
"recall_draft":
{ Args: { "p_draft": string }; Returns: undefined
                           },
"record_change":
{ Args: { "p_field"?: string,"p_op": Database["public"]['Enums']["change_op"],"p_row_id": string,"p_school": string,"p_table": string,"p_value"?: Json }; Returns: string
                           },
"record_changes":
{ Args: { "p_changes": Json,"p_school": string }; Returns: (string)[]
                           },
"record_platform_status":
{ Args: { "p_key": string,"p_value": Json }; Returns: undefined
                           },
"release_lock":
{ Args: { "p_school": string }; Returns: undefined
                           },
"repeat_lunch_week_to_draft":
{ Args: { "p_source": string,"p_until": string }; Returns: Json
                           },
"request_rebuild":
{ Args: { "p_school": string }; Returns: undefined
                           },
"resolve_conflict":
{ Args: { "p_change": string,"p_choice": string }; Returns: undefined
                           },
"resolve_target_section":
{ Args: { "p_field": string,"p_row_id": string,"p_school": string,"p_table": string,"p_value"?: Json }; Returns: Database["public"]['Enums']["section_key"]
                           },
"restore_to_change":
{ Args: { "p_change": string }; Returns: (string)[]
                           },
"rollover_gallery_ids":
{ Args: { "p_list": string,"p_options": Json,"p_school": string }; Returns: (string)[]
                           },
"rollover_option":
{ Args: { "p_key": string,"p_options": Json }; Returns: boolean
                           },
"school_storage_usage":
{ Args: { "p_school": string }; Returns: {
              "bytes_limit": number,"bytes_used": number
            }[]
                           },
"school_year_label_for":
{ Args: { "p_date": string }; Returns: string
                           },
"send_back_draft":
{ Args: { "p_draft": string,"p_note"?: string }; Returns: undefined
                           },
"set_school_active":
{ Args: { "p_active": boolean,"p_school": string }; Returns: undefined
                           },
"start_school_year_to_draft":
{ Args: { "p_ends_on": string,"p_label": string,"p_options": Json,"p_school": string,"p_starts_on": string }; Returns: string
                           },
"storage_path_school":
{ Args: { "p_name": string }; Returns: string
                           },
"submit_draft":
{ Args: { "p_draft": string,"p_note"?: string }; Returns: undefined
                           },
"take_over_lock":
{ Args: { "p_school": string }; Returns: string
                           },
"undo_change":
{ Args: { "p_change": string }; Returns: undefined
                           },
"undone_change_retention_days":
{ Args: Record<PropertyKey, never>; Returns: number
                           },
"unsent_messages":
{ Args: { "p_limit"?: number }; Returns: {
              "body": string,
"created_at": string,
"email": string,
"id": string,
"ip_hash": string | null,
"name": string,
"phone": string | null,
"read_at": string | null,
"school_id": string,
"topic": string,
"was_emailed": boolean
            }[]
                          SetofOptions: {
        from: "*"
        to: "messages"
        isOneToOne: false
        isSetofReturn: true
      } },
"update_member":
{ Args: { "p_member": string,"p_role": Database["public"]['Enums']["member_role"],"p_sections": (Database["public"]['Enums']["section_key"])[] }; Returns: undefined
                           },
"validate_publish":
{ Args: { "p_change_ids": (string)[],"p_draft": string }; Returns: Json
                           }
          }
          Enums: {
            "activity_action": "create"|"update"|"publish"|"unpublish"|"archive"|"delete","change_op": "create"|"update"|"archive"|"restore"|"delete","change_state": "pending"|"published"|"undone"|"conflicted"|"dropped","document_type": "uniform_guide"|"application_form"|"medical_form"|"permission_form"|"athletics_form"|"lunch_menu"|"calendar"|"handbook"|"announcement_attachment"|"other","draft_status": "open"|"submitted"|"published"|"conflicted"|"discarded","event_category": "school"|"athletics"|"chapel"|"holiday"|"exam"|"other","lunch_item_kind": "main"|"side"|"drink"|"dessert"|"snack","media_bucket": "images"|"documents","member_role": "school_admin"|"editor"|"section_editor","page_key": "home"|"about"|"academics"|"admissions"|"athletics"|"calendar"|"resources"|"contact","permission_kind": "section"|"admin"|"any_editor","person_category": "staff"|"student","person_gender": "female"|"male"|"unspecified","person_role": "principal"|"vice_principal"|"senior_master"|"lead_teacher"|"teacher"|"coach"|"office"|"other"|"head_prefect"|"deputy_head_prefect"|"prefect"|"founder"|"spiritual_advisor"|"operations_manager"|"chairperson","school_plan": "tier1"|"tier2","school_user_status": "active"|"invited"|"invite_expired"|"turned_off","section_key": "announcements"|"events"|"terms"|"lunch"|"documents"|"people"|"athletics"|"uniforms"|"admissions"|"academics"|"about"|"pages"|"gallery"
          }
          CompositeTypes: {
            [_ in never]: never
          }
        },"public_api": {
          Tables: {
            [_ in never]: never
          }
          Views: {
            "about_reasons": {
                  Row: {
                    "body_md": string | null,"id": string,"school_id": string,"school_slug": string,"sort_order": number,"title": string
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "about_reasons_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"achievements": {
                  Row: {
                    "description": string | null,"id": string,"image_alt": string | null,"image_path": string | null,"image_position": string | null,"is_featured": boolean,"school_id": string,"school_slug": string,"sort_order": number,"title": string,"year_label": string
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "achievements_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"admission_dates": {
                  Row: {
                    "date_text": string,"id": string,"label": string,"school_id": string,"school_slug": string,"sort_order": number
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "admission_dates_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"admission_steps": {
                  Row: {
                    "body_md": string | null,"id": string,"school_id": string,"school_slug": string,"sort_order": number,"title": string
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "admission_steps_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"announcements": {
                  Row: {
                    "attachment_name": string | null,"attachment_path": string | null,"attachment_size_bytes": number | null,"body_md": string | null,"expires_at": string | null,"id": string,"image_alt": string | null,"image_path": string | null,"image_position": string | null,"is_pinned": boolean,"is_welcome": boolean,"link_url": string | null,"publish_at": string,"school_id": string,"school_slug": string,"slug": string,"subtitle": string | null,"title": string | null
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "announcements_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"course_categories": {
                  Row: {
                    "colour": string | null,"icon": string | null,"id": string,"name": string,"school_id": string,"school_slug": string,"sort_order": number
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "course_categories_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"course_grades": {
                  Row: {
                    "book_list": string | null,"course_id": string,"curriculum_mime_type": string | null,"curriculum_name": string | null,"curriculum_path": string | null,"grade_id": string,"id": string,"school_id": string,"school_slug": string
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "course_grades_course_id_fkey"
      columns: ["course_id"]
isOneToOne: false
      referencedRelation: "courses"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "course_grades_grade_id_fkey"
      columns: ["grade_id"]
isOneToOne: false
      referencedRelation: "grades"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "course_grades_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"courses": {
                  Row: {
                    "category_id": string,"description": string | null,"id": string,"image_alt": string | null,"image_path": string | null,"image_position": string | null,"name": string,"school_id": string,"school_slug": string,"slug": string,"sort_order": number
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "courses_category_id_fkey"
      columns: ["category_id"]
isOneToOne: false
      referencedRelation: "course_categories"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "courses_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"divisions": {
                  Row: {
                    "description": string | null,"division_image_alt": string | null,"division_image_path": string | null,"division_image_position": string | null,"id": string,"image_alt": string | null,"image_path": string | null,"image_position": string | null,"leader_full_name": string | null,"leader_gender": Database["public"]['Enums']["person_gender"] | null,"leader_honorific": string | null,"leader_person_id": string | null,"leader_title": string | null,"name": string,"parent_id": string | null,"school_id": string,"school_slug": string,"sort_order": number
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "divisions_parent_id_fkey"
      columns: ["parent_id"]
isOneToOne: false
      referencedRelation: "divisions"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "divisions_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"documents": {
                  Row: {
                    "description": string | null,"file_path": string,"grade": string | null,"id": string,"is_current_year": boolean | null,"mime_type": string,"name": string,"school_id": string,"school_slug": string,"school_year_label": string | null,"size_bytes": number,"sort_order": number,"type": Database["public"]['Enums']["document_type"]
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "documents_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"events": {
                  Row: {
                    "category": Database["public"]['Enums']["event_category"],"description_md": string | null,"document_path": string | null,"ends_at": string | null,"id": string,"image_alt": string | null,"image_path": string | null,"image_position": string | null,"is_all_day": boolean,"is_past": boolean | null,"link_label": string | null,"link_url": string | null,"place": string | null,"school_id": string,"school_slug": string,"starts_at": string,"team_id": string | null,"team_name": string | null,"title": string
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "events_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"fees": {
                  Row: {
                    "amount_text": string,"id": string,"level": string,"note": string | null,"school_id": string,"school_slug": string,"sort_order": number
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "fees_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"gallery_categories": {
                  Row: {
                    "id": string,"name": string,"school_id": string,"school_slug": string,"sort_order": number
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "gallery_categories_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"gallery_photos": {
                  Row: {
                    "caption": string | null,"category_id": string | null,"height": number | null,"home_sort_order": number | null,"id": string,"image_alt": string | null,"image_path": string,"image_position": string | null,"is_pinned": boolean | null,"school_id": string,"school_slug": string,"school_year_id": string | null,"sort_order": number,"taken_on": string | null,"title": string | null,"width": number | null
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "gallery_photos_category_id_fkey"
      columns: ["category_id"]
isOneToOne: false
      referencedRelation: "gallery_categories"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "gallery_photos_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"grades": {
                  Row: {
                    "description": string | null,"division_id": string,"id": string,"image_alt": string | null,"image_path": string | null,"image_position": string | null,"school_id": string,"school_slug": string,"sort_order": number,"title": string
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "grades_division_id_fkey"
      columns: ["division_id"]
isOneToOne: false
      referencedRelation: "divisions"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "grades_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"history_items": {
                  Row: {
                    "body_md": string,"id": string,"school_id": string,"school_slug": string,"sort_order": number,"year_label": string
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "history_items_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"honours": {
                  Row: {
                    "description": string | null,"id": string,"image_alt": string | null,"image_path": string | null,"image_position": string | null,"is_featured": boolean,"school_id": string,"school_slug": string,"sort_order": number,"team_id": string | null,"team_name": string | null,"title": string,"year_label": string
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "honours_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"payment_methods": {
                  Row: {
                    "details": string,"id": string,"school_id": string,"school_slug": string,"sort_order": number,"title": string
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "payment_methods_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"people": {
                  Row: {
                    "bio_md": string | null,"category": Database["public"]['Enums']["person_category"],"display_title": string | null,"division_id": string | null,"division_name": string | null,"full_name": string,"gender": Database["public"]['Enums']["person_gender"],"honorific": string | null,"id": string,"image_alt": string | null,"image_path": string | null,"image_position": string | null,"is_plural": boolean,"role": Database["public"]['Enums']["person_role"],"school_id": string,"school_slug": string,"school_year_label": string | null,"sort_order": number
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "people_division_id_fkey"
      columns: ["division_id"]
isOneToOne: false
      referencedRelation: "divisions"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "people_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"person_courses": {
                  Row: {
                    "course_id": string,"id": string,"person_id": string,"school_id": string,"school_slug": string
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "person_courses_course_id_fkey"
      columns: ["course_id"]
isOneToOne: false
      referencedRelation: "courses"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "person_courses_person_id_fkey"
      columns: ["person_id"]
isOneToOne: false
      referencedRelation: "divisions"
      referencedColumns: ["leader_person_id"]
    },{
      foreignKeyName: "person_courses_person_id_fkey"
      columns: ["person_id"]
isOneToOne: false
      referencedRelation: "people"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "person_courses_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"principles": {
                  Row: {
                    "body_md": string,"id": string,"school_id": string,"school_slug": string,"sort_order": number,"title": string
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "principles_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"required_documents": {
                  Row: {
                    "id": string,"label": string,"note": string | null,"school_id": string,"school_slug": string,"sort_order": number
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "required_documents_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"schools": {
                  Row: {
                    "address": string | null,"admissions_year_label": string | null,"athletics_name": string | null,"athletics_requirements_md": string | null,"bank_account_name": string | null,"bank_account_number": string | null,"bank_branch": string | null,"bank_branch_code": string | null,"bank_code": string | null,"bank_name": string | null,"brand_accent": string | null,"brand_primary": string | null,"business_office_email": string | null,"business_office_hours": string | null,"contact_topics": (string)[] | null,"crest_alt": string | null,"crest_path": string | null,"email": string | null,"facebook_url": string | null,"hero_image_alt": string | null,"hero_image_path": string | null,"hero_image_position": string | null,"map_embed_url": string | null,"motto": string | null,"name": string,"office_hours": string | null,"parent_portal_url": string | null,"phone": string | null,"school_id": string,"school_slug": string,"school_year_ends_on": string | null,"school_year_label": string | null,"school_year_starts_on": string | null,"share_image_path": string | null,"short_name": string,"show_athletics_requirements": boolean | null,"tagline": string | null,"teacher_portal_url": string | null,"theme_overrides": Json | null,"theme_reference": string | null,"theme_text": string | null,"theme_tokens": Json | null,"timezone": string,"wordmark_line1": string | null,"wordmark_line2": string | null
                  }
                  ComputedFields: never
                  Relationships: [
                    
                  ]
                },"teams": {
                  Row: {
                    "coach_name": string | null,"coach_person_full_name": string | null,"coach_person_gender": Database["public"]['Enums']["person_gender"] | null,"coach_person_honorific": string | null,"groups_text": string | null,"id": string,"image_alt": string | null,"image_path": string | null,"image_position": string | null,"name": string,"school_id": string,"school_slug": string,"sort_order": number
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "teams_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"terms": {
                  Row: {
                    "ends_on": string | null,"id": string,"is_current_year": boolean,"midterm_note": string | null,"name": string,"school_id": string,"school_slug": string,"school_year_label": string,"sort_order": number,"starts_on": string | null
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "terms_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"timetable_schedules": {
                  Row: {
                    "heading": string,"id": string,"school_id": string,"school_slug": string,"sort_order": number
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "timetable_schedules_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"timetable_slots": {
                  Row: {
                    "activity": string,"id": string,"schedule_id": string,"school_id": string,"school_slug": string,"sort_order": number,"time_text": string
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "timetable_slots_schedule_id_fkey"
      columns: ["schedule_id"]
isOneToOne: false
      referencedRelation: "timetable_schedules"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "timetable_slots_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"uniform_groups": {
                  Row: {
                    "id": string,"label": string,"rules_md": string | null,"school_id": string,"school_slug": string,"sort_order": number
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "uniform_groups_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                },"uniform_options": {
                  Row: {
                    "caption": string,"group_id": string,"id": string,"image_alt": string | null,"image_path": string | null,"image_position": string | null,"school_id": string,"school_slug": string,"sort_order": number
                  }
                  ComputedFields: never
                  Relationships: [
                    {
      foreignKeyName: "uniform_options_group_id_fkey"
      columns: ["group_id"]
isOneToOne: false
      referencedRelation: "uniform_groups"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "uniform_options_school_id_fkey"
      columns: ["school_id"]
isOneToOne: false
      referencedRelation: "schools"
      referencedColumns: ["school_id"]
    }
                  ]
                }
          }
          Functions: {
            "get_current_lunch_week":
{ Args: { "p_school_slug": string }; Returns: Json
                           },
"get_school_by_hostname":
{ Args: { "p_hostname": string }; Returns: string
                           },
"get_site_version":
{ Args: { "p_school_slug": string }; Returns: number
                           },
"get_upcoming_events":
{ Args: { "p_limit"?: number,"p_school_slug": string }; Returns: {
              "category": Database["public"]['Enums']["event_category"],
"description_md": string | null,
"document_path": string | null,
"ends_at": string | null,
"id": string,
"image_alt": string | null,
"image_path": string | null,
"image_position": string | null,
"is_all_day": boolean,
"is_past": boolean | null,
"link_label": string | null,
"link_url": string | null,
"place": string | null,
"school_id": string,
"school_slug": string,
"starts_at": string,
"team_id": string | null,
"team_name": string | null,
"title": string
            }[]
                          SetofOptions: {
        from: "*"
        to: "events"
        isOneToOne: false
        isSetofReturn: true
      } }
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
      Row: infer R
    }
    ? R
    : never
  : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Insert: infer I
    }
    ? I
    : never
  : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Update: infer U
    }
    ? U
    : never
  : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
  ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
  : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "public": {
          Enums: {
            "activity_action": ["create", "update", "publish", "unpublish", "archive", "delete"],"change_op": ["create", "update", "archive", "restore", "delete"],"change_state": ["pending", "published", "undone", "conflicted", "dropped"],"document_type": ["uniform_guide", "application_form", "medical_form", "permission_form", "athletics_form", "lunch_menu", "calendar", "handbook", "announcement_attachment", "other"],"draft_status": ["open", "submitted", "published", "conflicted", "discarded"],"event_category": ["school", "athletics", "chapel", "holiday", "exam", "other"],"lunch_item_kind": ["main", "side", "drink", "dessert", "snack"],"media_bucket": ["images", "documents"],"member_role": ["school_admin", "editor", "section_editor"],"page_key": ["home", "about", "academics", "admissions", "athletics", "calendar", "resources", "contact"],"permission_kind": ["section", "admin", "any_editor"],"person_category": ["staff", "student"],"person_gender": ["female", "male", "unspecified"],"person_role": ["principal", "vice_principal", "senior_master", "lead_teacher", "teacher", "coach", "office", "other", "head_prefect", "deputy_head_prefect", "prefect", "founder", "spiritual_advisor", "operations_manager", "chairperson"],"school_plan": ["tier1", "tier2"],"school_user_status": ["active", "invited", "invite_expired", "turned_off"],"section_key": ["announcements", "events", "terms", "lunch", "documents", "people", "athletics", "uniforms", "admissions", "academics", "about", "pages", "gallery"]
          }
        },"public_api": {
          Enums: {
            
          }
        }
} as const
