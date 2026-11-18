
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "public": {
          Tables: {
            "activity_log": {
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
                },"media": {
                  Row: {
                    "alt_text": string | null,"bucket": Database["public"]['Enums']["media_bucket"],"created_at": string,"focal_point": string | null,"height": number | null,"id": string,"is_decorative": boolean,"mime_type": string,"path": string,"school_id": string,"size_bytes": number,"updated_at": string,"uploaded_by": string,"width": number | null
                  }
                  ComputedFields: never
                  Insert: {
                    "alt_text"?: string | null,"bucket": Database["public"]['Enums']["media_bucket"],"created_at"?: string,"focal_point"?: string | null,"height"?: number | null,"id"?: string,"is_decorative"?: boolean,"mime_type": string,"path": string,"school_id": string,"size_bytes": number,"updated_at"?: string,"uploaded_by"?: string,"width"?: number | null
                  }
                  Update: {
                    "alt_text"?: string | null,"bucket"?: Database["public"]['Enums']["media_bucket"],"created_at"?: string,"focal_point"?: string | null,"height"?: number | null,"id"?: string,"is_decorative"?: boolean,"mime_type"?: string,"path"?: string,"school_id"?: string,"size_bytes"?: number,"updated_at"?: string,"uploaded_by"?: string,"width"?: number | null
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
                    "address": string | null,"athletics_name": string | null,"contact_topics": (string)[],"email": string | null,"facebook_url": string | null,"map_embed_url": string | null,"motto": string | null,"office_hours": string | null,"phone": string | null,"school_id": string,"tagline": string | null,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "address"?: string | null,"athletics_name"?: string | null,"contact_topics"?: (string)[],"email"?: string | null,"facebook_url"?: string | null,"map_embed_url"?: string | null,"motto"?: string | null,"office_hours"?: string | null,"phone"?: string | null,"school_id": string,"tagline"?: string | null,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "address"?: string | null,"athletics_name"?: string | null,"contact_topics"?: (string)[],"email"?: string | null,"facebook_url"?: string | null,"map_embed_url"?: string | null,"motto"?: string | null,"office_hours"?: string | null,"phone"?: string | null,"school_id"?: string,"tagline"?: string | null,"updated_at"?: string,"updated_by"?: string | null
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
            "apply_child_policies":
{ Args: { "p_section": Database["public"]['Enums']["section_key"],"p_table": unknown }; Returns: undefined
                           },
"apply_content_policies":
{ Args: { "p_section": Database["public"]['Enums']["section_key"],"p_table": unknown }; Returns: undefined
                           },
"apply_singleton_policies":
{ Args: { "p_section"?: Database["public"]['Enums']["section_key"],"p_table": unknown }; Returns: undefined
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
"current_actor":
{ Args: Record<PropertyKey, never>; Returns: string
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
"school_storage_usage":
{ Args: { "p_school": string }; Returns: {
              "bytes_limit": number,"bytes_used": number
            }[]
                           },
"school_year_label_for":
{ Args: { "p_date": string }; Returns: string
                           }
          }
          Enums: {
            "activity_action": "create"|"update"|"publish"|"unpublish"|"archive"|"delete","document_type": "book_list"|"uniform_guide"|"application_form"|"medical_form"|"permission_form"|"athletics_form"|"lunch_menu"|"calendar"|"handbook"|"announcement_attachment"|"other","event_category": "school"|"athletics"|"chapel"|"holiday"|"exam"|"other","lunch_item_kind": "main"|"side"|"drink"|"dessert"|"snack","media_bucket": "images"|"documents","member_role": "school_admin"|"editor"|"section_editor","page_key": "home"|"about"|"academics"|"admissions"|"athletics"|"calendar"|"resources"|"contact","person_category": "staff"|"student","person_division": "high_school"|"lower_school"|"whole_school","person_gender": "female"|"male"|"unspecified","person_role": "principal"|"vice_principal"|"senior_master"|"lead_teacher"|"teacher"|"coach"|"office"|"other"|"head_prefect"|"deputy_head_prefect"|"prefect","school_plan": "tier1"|"tier2","section_key": "announcements"|"events"|"terms"|"lunch"|"documents"|"people"|"athletics"|"uniforms"|"admissions"|"academics"|"about"|"pages"
          }
          CompositeTypes: {
            [_ in never]: never
          }
        },"public_api": {
          Tables: {
            [_ in never]: never
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            [_ in never]: never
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
            "activity_action": ["create", "update", "publish", "unpublish", "archive", "delete"],"document_type": ["book_list", "uniform_guide", "application_form", "medical_form", "permission_form", "athletics_form", "lunch_menu", "calendar", "handbook", "announcement_attachment", "other"],"event_category": ["school", "athletics", "chapel", "holiday", "exam", "other"],"lunch_item_kind": ["main", "side", "drink", "dessert", "snack"],"media_bucket": ["images", "documents"],"member_role": ["school_admin", "editor", "section_editor"],"page_key": ["home", "about", "academics", "admissions", "athletics", "calendar", "resources", "contact"],"person_category": ["staff", "student"],"person_division": ["high_school", "lower_school", "whole_school"],"person_gender": ["female", "male", "unspecified"],"person_role": ["principal", "vice_principal", "senior_master", "lead_teacher", "teacher", "coach", "office", "other", "head_prefect", "deputy_head_prefect", "prefect"],"school_plan": ["tier1", "tier2"],"section_key": ["announcements", "events", "terms", "lunch", "documents", "people", "athletics", "uniforms", "admissions", "academics", "about", "pages"]
          }
        },"public_api": {
          Enums: {
            
          }
        }
} as const
