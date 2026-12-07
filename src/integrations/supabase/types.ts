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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      admin_profiles: {
        Row: {
          created_at: string
          display_name: string
          id: string
          is_active: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name: string
          id: string
          is_active?: boolean
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_name?: string
          id?: string
          is_active?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      analytics_events: {
        Row: {
          anonymous_session_id: string | null
          created_at: string
          cta_source: string | null
          event_name: Database["public"]["Enums"]["analytics_event_name"]
          group_id: string | null
          id: string
          occurred_at: string
          offer_id: string | null
          page_path: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
        }
        ComputedFields: never
        Insert: {
          anonymous_session_id?: string | null
          created_at?: string
          cta_source?: string | null
          event_name: Database["public"]["Enums"]["analytics_event_name"]
          group_id?: string | null
          id?: string
          occurred_at?: string
          offer_id?: string | null
          page_path?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Update: {
          anonymous_session_id?: string | null
          created_at?: string
          cta_source?: string | null
          event_name?: Database["public"]["Enums"]["analytics_event_name"]
          group_id?: string | null
          id?: string
          occurred_at?: string
          offer_id?: string | null
          page_path?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "analytics_events_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "whatsapp_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "analytics_events_offer_id_fkey"
            columns: ["offer_id"]
            isOneToOne: false
            referencedRelation: "featured_offers"
            referencedColumns: ["id"]
          },
        ]
      }
      analytics_sessions: {
        Row: {
          created_at: string
          id: string
          landing_path: string
          origin_category: string
          referrer_domain: string | null
          session_id: string
          updated_at: string
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          landing_path: string
          origin_category: string
          referrer_domain?: string | null
          session_id: string
          updated_at?: string
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          landing_path?: string
          origin_category?: string
          referrer_domain?: string | null
          session_id?: string
          updated_at?: string
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Relationships: []
      }
      audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          entity_id: string | null
          entity_type: string
          id: string
          metadata: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type: string
          id?: string
          metadata?: NonNullable<Json>
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string
          id?: string
          metadata?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "audit_logs_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "admin_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      featured_offers: {
        Row: {
          affiliate_url: string | null
          category: string
          coupon_code: string | null
          created_at: string
          current_price: number
          description: string | null
          display_order: number
          expires_at: string | null
          id: string
          image_url: string | null
          last_verified_at: string | null
          marketplace_id: string
          previous_price: number | null
          previous_price_verified: boolean
          starts_at: string | null
          status: Database["public"]["Enums"]["offer_status"]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          affiliate_url?: string | null
          category: string
          coupon_code?: string | null
          created_at?: string
          current_price: number
          description?: string | null
          display_order?: number
          expires_at?: string | null
          id?: string
          image_url?: string | null
          last_verified_at?: string | null
          marketplace_id: string
          previous_price?: number | null
          previous_price_verified?: boolean
          starts_at?: string | null
          status?: Database["public"]["Enums"]["offer_status"]
          title: string
          updated_at?: string
        }
        Update: {
          affiliate_url?: string | null
          category?: string
          coupon_code?: string | null
          created_at?: string
          current_price?: number
          description?: string | null
          display_order?: number
          expires_at?: string | null
          id?: string
          image_url?: string | null
          last_verified_at?: string | null
          marketplace_id?: string
          previous_price?: number | null
          previous_price_verified?: boolean
          starts_at?: string | null
          status?: Database["public"]["Enums"]["offer_status"]
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "featured_offers_marketplace_id_fkey"
            columns: ["marketplace_id"]
            isOneToOne: false
            referencedRelation: "marketplaces"
            referencedColumns: ["id"]
          },
        ]
      }
      group_member_snapshots: {
        Row: {
          created_at: string
          group_id: string
          id: string
          member_count: number
          recorded_at: string
          recorded_by: string | null
          source: Database["public"]["Enums"]["snapshot_source"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          group_id: string
          id?: string
          member_count: number
          recorded_at?: string
          recorded_by?: string | null
          source?: Database["public"]["Enums"]["snapshot_source"]
        }
        Update: {
          created_at?: string
          group_id?: string
          id?: string
          member_count?: number
          recorded_at?: string
          recorded_by?: string | null
          source?: Database["public"]["Enums"]["snapshot_source"]
        }
        Relationships: [
          {
            foreignKeyName: "group_member_snapshots_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "whatsapp_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "group_member_snapshots_recorded_by_fkey"
            columns: ["recorded_by"]
            isOneToOne: false
            referencedRelation: "admin_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      landing_page_settings: {
        Row: {
          created_at: string
          id: string
          is_public: boolean
          setting_key: string
          setting_value: NonNullable<Json>
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_public?: boolean
          setting_key: string
          setting_value?: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          is_public?: boolean
          setting_key?: string
          setting_value?: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "landing_page_settings_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "admin_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_campaigns: {
        Row: {
          actual_spend: number
          budget: number
          created_at: string
          end_date: string | null
          id: string
          name: string
          objective: string | null
          platform: string
          start_date: string
          status: Database["public"]["Enums"]["campaign_status"]
          updated_at: string
          utm_campaign: string | null
        }
        ComputedFields: never
        Insert: {
          actual_spend?: number
          budget?: number
          created_at?: string
          end_date?: string | null
          id?: string
          name: string
          objective?: string | null
          platform: string
          start_date: string
          status?: Database["public"]["Enums"]["campaign_status"]
          updated_at?: string
          utm_campaign?: string | null
        }
        Update: {
          actual_spend?: number
          budget?: number
          created_at?: string
          end_date?: string | null
          id?: string
          name?: string
          objective?: string | null
          platform?: string
          start_date?: string
          status?: Database["public"]["Enums"]["campaign_status"]
          updated_at?: string
          utm_campaign?: string | null
        }
        Relationships: []
      }
      marketing_settings: {
        Row: {
          created_at: string
          id: string
          internal_tracking_enabled: boolean
          meta_pixel_enabled: boolean
          meta_pixel_id: string | null
          monthly_budget: number
          setting_key: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          internal_tracking_enabled?: boolean
          meta_pixel_enabled?: boolean
          meta_pixel_id?: string | null
          monthly_budget?: number
          setting_key?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          internal_tracking_enabled?: boolean
          meta_pixel_enabled?: boolean
          meta_pixel_id?: string | null
          monthly_budget?: number
          setting_key?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "marketing_settings_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "admin_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      marketplaces: {
        Row: {
          created_at: string
          display_order: number
          id: string
          is_active: boolean
          logo_url: string | null
          name: string
          slug: string
          updated_at: string
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          logo_url?: string | null
          name: string
          slug: string
          updated_at?: string
          website_url?: string | null
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          logo_url?: string | null
          name?: string
          slug?: string
          updated_at?: string
          website_url?: string | null
        }
        Relationships: []
      }
      showcase_products: {
        Row: {
          category: string
          created_at: string
          display_order: number
          id: string
          image_url: string
          is_active: boolean
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          display_order?: number
          id?: string
          image_url: string
          is_active?: boolean
          title: string
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          display_order?: number
          id?: string
          image_url?: string
          is_active?: boolean
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      social_proof_events: {
        Row: {
          created_at: string
          created_by: string | null
          event_type: Database["public"]["Enums"]["social_proof_event_type"]
          group_id: string
          id: string
          is_visible: boolean
          member_count: number | null
          occurred_at: string
          source: string
          verification_status: Database["public"]["Enums"]["verification_status"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          event_type: Database["public"]["Enums"]["social_proof_event_type"]
          group_id: string
          id?: string
          is_visible?: boolean
          member_count?: number | null
          occurred_at: string
          source: string
          verification_status?: Database["public"]["Enums"]["verification_status"]
        }
        Update: {
          created_at?: string
          created_by?: string | null
          event_type?: Database["public"]["Enums"]["social_proof_event_type"]
          group_id?: string
          id?: string
          is_visible?: boolean
          member_count?: number | null
          occurred_at?: string
          source?: string
          verification_status?: Database["public"]["Enums"]["verification_status"]
        }
        Relationships: [
          {
            foreignKeyName: "social_proof_events_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "admin_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "social_proof_events_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "whatsapp_groups"
            referencedColumns: ["id"]
          },
        ]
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
      whatsapp_groups: {
        Row: {
          created_at: string
          current_members: number
          description: string | null
          id: string
          invite_url: string | null
          members_updated_at: string
          name: string
          operational_capacity: number
          priority: number
          status: Database["public"]["Enums"]["whatsapp_group_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_members?: number
          description?: string | null
          id?: string
          invite_url?: string | null
          members_updated_at?: string
          name: string
          operational_capacity: number
          priority?: number
          status?: Database["public"]["Enums"]["whatsapp_group_status"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          current_members?: number
          description?: string | null
          id?: string
          invite_url?: string | null
          members_updated_at?: string
          name?: string
          operational_capacity?: number
          priority?: number
          status?: Database["public"]["Enums"]["whatsapp_group_status"]
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_my_admin_role: {
        Args: Record<PropertyKey, never>
        Returns: Database["public"]["Enums"]["app_role"]
      }
    }
    Enums: {
      analytics_event_name:
        | "page_view"
        | "cta_click"
        | "whatsapp_invite_click"
        | "offer_view"
        | "group_join_confirmed"
        | "whatsapp_group_click"
        | "instagram_click"
      app_role: "admin" | "editor"
      campaign_status: "draft" | "active" | "paused" | "completed" | "archived"
      offer_status: "draft" | "active" | "expired" | "archived"
      snapshot_source: "manual" | "authorized_integration"
      social_proof_event_type: "group_join_confirmed" | "member_count_updated"
      verification_status: "pending" | "verified" | "rejected"
      whatsapp_group_status:
        | "active"
        | "paused"
        | "full"
        | "standby"
        | "archived"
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
      analytics_event_name: [
        "page_view",
        "cta_click",
        "whatsapp_invite_click",
        "offer_view",
        "group_join_confirmed",
        "whatsapp_group_click",
        "instagram_click",
      ],
      app_role: ["admin", "editor"],
      campaign_status: ["draft", "active", "paused", "completed", "archived"],
      offer_status: ["draft", "active", "expired", "archived"],
      snapshot_source: ["manual", "authorized_integration"],
      social_proof_event_type: ["group_join_confirmed", "member_count_updated"],
      verification_status: ["pending", "verified", "rejected"],
      whatsapp_group_status: [
        "active",
        "paused",
        "full",
        "standby",
        "archived",
      ],
    },
  },
} as const
