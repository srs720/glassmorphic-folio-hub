export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      ai_knowledge_base: {
        Row: {
          content: string
          created_at: string
          id: string
          is_active: boolean
          sort_order: number
          topic: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: string
          created_at?: string
          id?: string
          is_active?: boolean
          sort_order?: number
          topic: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          is_active?: boolean
          sort_order?: number
          topic?: string
          updated_at?: string
        }
        Relationships: []
      }
      auth_reset_codes: {
        Row: {
          code: string
          created_at: string
          email: string
          expires_at: string
          id: string
          used: boolean
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          email: string
          expires_at: string
          id?: string
          used?: boolean
        }
        Update: {
          code?: string
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          used?: boolean
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          content: string
          content_bn: string | null
          cover_path: string | null
          created_at: string
          excerpt: string
          excerpt_bn: string | null
          id: string
          published_at: string | null
          seo_description: string
          seo_description_bn: string | null
          seo_title: string
          seo_title_bn: string | null
          slug: string
          sort_order: number
          status: string
          tags: string[]
          title: string
          title_bn: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: string
          content_bn?: string | null
          cover_path?: string | null
          created_at?: string
          excerpt?: string
          excerpt_bn?: string | null
          id?: string
          published_at?: string | null
          seo_description?: string
          seo_description_bn?: string | null
          seo_title?: string
          seo_title_bn?: string | null
          slug: string
          sort_order?: number
          status?: string
          tags?: string[]
          title: string
          title_bn?: string | null
          updated_at?: string
        }
        Update: {
          content?: string
          content_bn?: string | null
          cover_path?: string | null
          created_at?: string
          excerpt?: string
          excerpt_bn?: string | null
          id?: string
          published_at?: string | null
          seo_description?: string
          seo_description_bn?: string | null
          seo_title?: string
          seo_title_bn?: string | null
          slug?: string
          sort_order?: number
          status?: string
          tags?: string[]
          title?: string
          title_bn?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      certificates: {
        Row: {
          created_at: string
          description: string | null
          description_bn: string | null
          id: string
          image_path: string | null
          issued_on: string | null
          issuer: string | null
          issuer_bn: string | null
          sort_order: number
          title: string
          title_bn: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          description_bn?: string | null
          id?: string
          image_path?: string | null
          issued_on?: string | null
          issuer?: string | null
          issuer_bn?: string | null
          sort_order?: number
          title: string
          title_bn?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          description_bn?: string | null
          id?: string
          image_path?: string | null
          issued_on?: string | null
          issuer?: string | null
          issuer_bn?: string | null
          sort_order?: number
          title?: string
          title_bn?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      crm_event_reminder_runs: {
        Row: {
          claimed_at: string
          event_date: string
          event_id: string
          event_time: string
          sent_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          claimed_at?: string
          event_date: string
          event_id: string
          event_time: string
          sent_at?: string | null
          status?: string
        }
        Update: {
          claimed_at?: string
          event_date?: string
          event_id?: string
          event_time?: string
          sent_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_event_reminder_runs_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "crm_events"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_events: {
        Row: {
          created_at: string
          description: string | null
          description_bn: string | null
          event_date: string
          event_time: string | null
          id: string
          is_public: boolean
          sort_order: number
          title: string
          title_bn: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          description_bn?: string | null
          event_date: string
          event_time?: string | null
          id?: string
          is_public?: boolean
          sort_order?: number
          title: string
          title_bn?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          description_bn?: string | null
          event_date?: string
          event_time?: string | null
          id?: string
          is_public?: boolean
          sort_order?: number
          title?: string
          title_bn?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      crm_profiles: {
        Row: {
          bio: string | null
          bio_bn: string | null
          created_at: string
          dob: string | null
          hobbies: string | null
          hobbies_bn: string | null
          id: string
          is_public: boolean
          name: string
          name_bn: string | null
          photo_path: string | null
          relation: string | null
          relation_bn: string | null
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          bio_bn?: string | null
          created_at?: string
          dob?: string | null
          hobbies?: string | null
          hobbies_bn?: string | null
          id?: string
          is_public?: boolean
          name: string
          name_bn?: string | null
          photo_path?: string | null
          relation?: string | null
          relation_bn?: string | null
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          bio?: string | null
          bio_bn?: string | null
          created_at?: string
          dob?: string | null
          hobbies?: string | null
          hobbies_bn?: string | null
          id?: string
          is_public?: boolean
          name?: string
          name_bn?: string | null
          photo_path?: string | null
          relation?: string | null
          relation_bn?: string | null
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      crm_reminder_runs: {
        Row: {
          claimed_at: string | null
          run_date: string
          sent_at: string
          status: string
        }
        ComputedFields: never
        Insert: {
          claimed_at?: string | null
          run_date: string
          sent_at?: string
          status?: string
        }
        Update: {
          claimed_at?: string | null
          run_date?: string
          sent_at?: string
          status?: string
        }
        Relationships: []
      }
      custom_links: {
        Row: {
          clicks: number
          created_at: string
          destination_url: string
          id: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          clicks?: number
          created_at?: string
          destination_url: string
          id?: string
          slug: string
        }
        Update: {
          clicks?: number
          created_at?: string
          destination_url?: string
          id?: string
          slug?: string
        }
        Relationships: []
      }
      cv_content: {
        Row: {
          achievements_awards: NonNullable<Json>
          contact_address: string
          contact_email: string
          contact_phone: string
          created_at: string
          experience: NonNullable<Json>
          github_url: string
          id: string
          languages: NonNullable<Json>
          linkedin_url: string
          professional_summary: string
          projects: NonNullable<Json>
          skill_groups: NonNullable<Json>
          skills: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          achievements_awards?: NonNullable<Json>
          contact_address?: string
          contact_email?: string
          contact_phone?: string
          created_at?: string
          experience?: NonNullable<Json>
          github_url?: string
          id?: string
          languages?: NonNullable<Json>
          linkedin_url?: string
          professional_summary?: string
          projects?: NonNullable<Json>
          skill_groups?: NonNullable<Json>
          skills?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          achievements_awards?: NonNullable<Json>
          contact_address?: string
          contact_email?: string
          contact_phone?: string
          created_at?: string
          experience?: NonNullable<Json>
          github_url?: string
          id?: string
          languages?: NonNullable<Json>
          linkedin_url?: string
          professional_summary?: string
          projects?: NonNullable<Json>
          skill_groups?: NonNullable<Json>
          skills?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      cv_requests: {
        Row: {
          created_at: string
          expires_at: string | null
          id: string
          otp: string | null
          otp_expiry: string | null
          purpose: string
          status: Database["public"]["Enums"]["cv_request_status"]
          updated_at: string
          user_email: string
          user_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string | null
          id?: string
          otp?: string | null
          otp_expiry?: string | null
          purpose?: string
          status?: Database["public"]["Enums"]["cv_request_status"]
          updated_at?: string
          user_email: string
          user_name: string
        }
        Update: {
          created_at?: string
          expires_at?: string | null
          id?: string
          otp?: string | null
          otp_expiry?: string | null
          purpose?: string
          status?: Database["public"]["Enums"]["cv_request_status"]
          updated_at?: string
          user_email?: string
          user_name?: string
        }
        Relationships: []
      }
      education_entries: {
        Row: {
          created_at: string
          description: string | null
          description_bn: string | null
          id: string
          institution: string | null
          institution_bn: string | null
          kind: string
          period: string | null
          period_bn: string | null
          sort_order: number
          title: string
          title_bn: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          description_bn?: string | null
          id?: string
          institution?: string | null
          institution_bn?: string | null
          kind: string
          period?: string | null
          period_bn?: string | null
          sort_order?: number
          title: string
          title_bn?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          description_bn?: string | null
          id?: string
          institution?: string | null
          institution_bn?: string | null
          kind?: string
          period?: string | null
          period_bn?: string | null
          sort_order?: number
          title?: string
          title_bn?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      email_settings: {
        Row: {
          app_password: string
          created_at: string
          id: string
          sender_email: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          app_password?: string
          created_at?: string
          id?: string
          sender_email?: string
          updated_at?: string
        }
        Update: {
          app_password?: string
          created_at?: string
          id?: string
          sender_email?: string
          updated_at?: string
        }
        Relationships: []
      }
      hobbies: {
        Row: {
          created_at: string
          description: string | null
          description_bn: string | null
          id: string
          image_path: string | null
          sort_order: number
          title: string
          title_bn: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          description_bn?: string | null
          id?: string
          image_path?: string | null
          sort_order?: number
          title: string
          title_bn?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          description_bn?: string | null
          id?: string
          image_path?: string | null
          sort_order?: number
          title?: string
          title_bn?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      messages: {
        Row: {
          archived: boolean
          created_at: string
          email: string
          id: string
          message: string
          name: string
        }
        ComputedFields: never
        Insert: {
          archived?: boolean
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
        }
        Update: {
          archived?: boolean
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
        }
        Relationships: []
      }
      people: {
        Row: {
          category: string
          created_at: string
          id: string
          image_path: string | null
          is_public: boolean
          name: string
          name_bn: string | null
          note: string | null
          note_bn: string | null
          relation: string | null
          relation_bn: string | null
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          id?: string
          image_path?: string | null
          is_public?: boolean
          name: string
          name_bn?: string | null
          note?: string | null
          note_bn?: string | null
          relation?: string | null
          relation_bn?: string | null
          sort_order?: number
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          id?: string
          image_path?: string | null
          is_public?: boolean
          name?: string
          name_bn?: string | null
          note?: string | null
          note_bn?: string | null
          relation?: string | null
          relation_bn?: string | null
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      quotes: {
        Row: {
          author: string | null
          author_bn: string | null
          category: string | null
          category_bn: string | null
          created_at: string
          id: string
          sort_order: number
          text: string
          text_bn: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          author_bn?: string | null
          category?: string | null
          category_bn?: string | null
          created_at?: string
          id?: string
          sort_order?: number
          text: string
          text_bn?: string | null
          updated_at?: string
        }
        Update: {
          author?: string | null
          author_bn?: string | null
          category?: string | null
          category_bn?: string | null
          created_at?: string
          id?: string
          sort_order?: number
          text?: string
          text_bn?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      secret_notes: {
        Row: {
          content: string
          created_at: string
          id: string
          passkey: string
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: string
          created_at?: string
          id?: string
          passkey: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          passkey?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      services: {
        Row: {
          created_at: string
          description: string
          icon_name: string
          id: string
          sort_order: number
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          icon_name?: string
          id?: string
          sort_order?: number
          title: string
        }
        Update: {
          created_at?: string
          description?: string
          icon_name?: string
          id?: string
          sort_order?: number
          title?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          avatar_path: string | null
          bio: string
          bio_bn: string | null
          contact_email: string | null
          education: string
          experience: string
          facebook_url: string | null
          github_url: string | null
          greeting: string | null
          greeting_bn: string | null
          hero_image_path: string | null
          id: string
          identity_line: string | null
          identity_line_bn: string | null
          linkedin_url: string | null
          location: string
          logo_path: string | null
          name: string
          name_bn: string | null
          phone: string | null
          resume_path: string | null
          slider_images: string[]
          tagline: string
          tagline_bn: string | null
          updated_at: string
          youtube_url: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_path?: string | null
          bio?: string
          bio_bn?: string | null
          contact_email?: string | null
          education?: string
          experience?: string
          facebook_url?: string | null
          github_url?: string | null
          greeting?: string | null
          greeting_bn?: string | null
          hero_image_path?: string | null
          id?: string
          identity_line?: string | null
          identity_line_bn?: string | null
          linkedin_url?: string | null
          location?: string
          logo_path?: string | null
          name?: string
          name_bn?: string | null
          phone?: string | null
          resume_path?: string | null
          slider_images?: string[]
          tagline?: string
          tagline_bn?: string | null
          updated_at?: string
          youtube_url?: string | null
        }
        Update: {
          avatar_path?: string | null
          bio?: string
          bio_bn?: string | null
          contact_email?: string | null
          education?: string
          experience?: string
          facebook_url?: string | null
          github_url?: string | null
          greeting?: string | null
          greeting_bn?: string | null
          hero_image_path?: string | null
          id?: string
          identity_line?: string | null
          identity_line_bn?: string | null
          linkedin_url?: string | null
          location?: string
          logo_path?: string | null
          name?: string
          name_bn?: string | null
          phone?: string | null
          resume_path?: string | null
          slider_images?: string[]
          tagline?: string
          tagline_bn?: string | null
          updated_at?: string
          youtube_url?: string | null
        }
        Relationships: []
      }
      skills: {
        Row: {
          category: string
          created_at: string
          id: string
          name: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          id?: string
          name: string
          sort_order?: number
        }
        Update: {
          category?: string
          created_at?: string
          id?: string
          name?: string
          sort_order?: number
        }
        Relationships: []
      }
      social_links: {
        Row: {
          created_at: string
          icon_name: string
          id: string
          platform_name: string
          sort_order: number
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          icon_name?: string
          id?: string
          platform_name: string
          sort_order?: number
          url: string
        }
        Update: {
          created_at?: string
          icon_name?: string
          id?: string
          platform_name?: string
          sort_order?: number
          url?: string
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          author_name: string
          author_role: string
          avatar_path: string | null
          content: string
          created_at: string
          id: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          author_name: string
          author_role?: string
          avatar_path?: string | null
          content: string
          created_at?: string
          id?: string
          sort_order?: number
        }
        Update: {
          author_name?: string
          author_role?: string
          avatar_path?: string | null
          content?: string
          created_at?: string
          id?: string
          sort_order?: number
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      check_cv_access: {
        Args: { _email: string }
        Returns: {
          expires_at: string
          status: string
          user_name: string
        }[]
      }
      claim_crm_daily_reminder: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      claim_due_crm_event_reminders: {
        Args: Record<PropertyKey, never>
        Returns: {
          event_date: string
          event_id: string
          event_time: string
          is_public: boolean
          title: string
        }[]
      }
      get_crm_reminder_digest: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_cv_for_email: { Args: { _email: string }; Returns: Json }
      get_public_crm_calendar: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_public_crm_profile: {
        Args: { _slug: string }
        Returns: {
          bio: string
          bio_bn: string
          dob: string
          hobbies: string
          hobbies_bn: string
          id: string
          name: string
          name_bn: string
          photo_path: string
          relation: string
          relation_bn: string
          slug: string
        }[]
      }
      get_public_people: { Args: Record<PropertyKey, never>; Returns: Json }
      get_public_site_settings: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_public_asset: { Args: { _path: string }; Returns: boolean }
      notes_by_passkey: {
        Args: { _passkey: string }
        Returns: {
          content: string
          created_at: string
          id: string
          title: string
        }[]
      }
      resolve_custom_link: { Args: { _slug: string }; Returns: string }
    }
    Enums: {
      app_role: "admin" | "user"
      cv_request_status: "unverified" | "pending" | "approved" | "rejected"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
      cv_request_status: ["unverified", "pending", "approved", "rejected"],
    },
  },
} as const
