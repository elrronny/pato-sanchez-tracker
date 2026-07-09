// Generado automáticamente desde el esquema real del proyecto Supabase
// "PATO SANCHEZ - TRACKER" (irmdhvalhuqkvedimkhf).
//
// NO editar a mano. Cuando el esquema cambie, regenerar con:
//   supabase gen types typescript --project-id irmdhvalhuqkvedimkhf > src/core/supabase/database.types.ts

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      accounts: {
        Row: {
          bank: string | null
          created_at: string
          id: string
          initial_balance: number
          last_four_digits: string | null
          last_reconciled_at: string | null
          name: string
          responsibility_center_id: string | null
          type: Database["public"]["Enums"]["account_type"]
          updated_at: string
          workspace_id: string
        }
        Insert: {
          bank?: string | null
          created_at?: string
          id?: string
          initial_balance?: number
          last_four_digits?: string | null
          last_reconciled_at?: string | null
          name: string
          responsibility_center_id?: string | null
          type: Database["public"]["Enums"]["account_type"]
          updated_at?: string
          workspace_id: string
        }
        Update: {
          bank?: string | null
          created_at?: string
          id?: string
          initial_balance?: number
          last_four_digits?: string | null
          last_reconciled_at?: string | null
          name?: string
          responsibility_center_id?: string | null
          type?: Database["public"]["Enums"]["account_type"]
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "accounts_responsibility_center_id_fkey"
            columns: ["responsibility_center_id"]
            isOneToOne: false
            referencedRelation: "financial_responsibility_centers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "accounts_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      alerts: {
        Row: {
          created_at: string
          id: string
          message: string
          read_by: string | null
          severity: string
          type: string
          workspace_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          message: string
          read_by?: string | null
          severity?: string
          type: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          read_by?: string | null
          severity?: string
          type?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "alerts_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      budgets: {
        Row: {
          amount: number
          category_id: string
          created_at: string
          id: string
          period_month: string
          updated_at: string
          workspace_id: string
        }
        Insert: {
          amount: number
          category_id: string
          created_at?: string
          id?: string
          period_month: string
          updated_at?: string
          workspace_id: string
        }
        Update: {
          amount?: number
          category_id?: string
          created_at?: string
          id?: string
          period_month?: string
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "budgets_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "budgets_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      cards: {
        Row: {
          bank: string | null
          created_at: string
          credit_limit: number | null
          cut_off_day: number | null
          id: string
          last_four_digits: string | null
          name: string
          payment_due_day: number | null
          responsibility_center_id: string | null
          type: Database["public"]["Enums"]["card_type"]
          updated_at: string
          workspace_id: string
        }
        Insert: {
          bank?: string | null
          created_at?: string
          credit_limit?: number | null
          cut_off_day?: number | null
          id?: string
          last_four_digits?: string | null
          name: string
          payment_due_day?: number | null
          responsibility_center_id?: string | null
          type?: Database["public"]["Enums"]["card_type"]
          updated_at?: string
          workspace_id: string
        }
        Update: {
          bank?: string | null
          created_at?: string
          credit_limit?: number | null
          cut_off_day?: number | null
          id?: string
          last_four_digits?: string | null
          name?: string
          payment_due_day?: number | null
          responsibility_center_id?: string | null
          type?: Database["public"]["Enums"]["card_type"]
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cards_responsibility_center_id_fkey"
            columns: ["responsibility_center_id"]
            isOneToOne: false
            referencedRelation: "financial_responsibility_centers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cards_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      categories: {
        Row: {
          created_at: string
          id: string
          name: string
          parent_category_id: string | null
          updated_at: string
          workspace_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          name: string
          parent_category_id?: string | null
          updated_at?: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          parent_category_id?: string | null
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "categories_parent_category_id_fkey"
            columns: ["parent_category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "categories_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      financial_responsibility_centers: {
        Row: {
          created_at: string
          id: string
          name: string
          type: Database["public"]["Enums"]["responsibility_type"]
          updated_at: string
          workspace_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          name: string
          type?: Database["public"]["Enums"]["responsibility_type"]
          updated_at?: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          type?: Database["public"]["Enums"]["responsibility_type"]
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "financial_responsibility_centers_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      installment_purchases: {
        Row: {
          card_id: string
          created_at: string
          description: string
          first_payment_date: string
          id: string
          installment_amount: number
          installment_count: number
          responsibility_center_id: string | null
          status: string
          total_amount: number
          updated_at: string
          workspace_id: string
        }
        Insert: {
          card_id: string
          created_at?: string
          description: string
          first_payment_date: string
          id?: string
          installment_amount: number
          installment_count: number
          responsibility_center_id?: string | null
          status?: string
          total_amount: number
          updated_at?: string
          workspace_id: string
        }
        Update: {
          card_id?: string
          created_at?: string
          description?: string
          first_payment_date?: string
          id?: string
          installment_amount?: number
          installment_count?: number
          responsibility_center_id?: string | null
          status?: string
          total_amount?: number
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "installment_purchases_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "card_balances"
            referencedColumns: ["card_id"]
          },
          {
            foreignKeyName: "installment_purchases_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "installment_purchases_responsibility_center_id_fkey"
            columns: ["responsibility_center_id"]
            isOneToOne: false
            referencedRelation: "financial_responsibility_centers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "installment_purchases_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      invitations: {
        Row: {
          accepted: boolean
          created_at: string
          id: string
          invited_by: string
          invited_email: string
          type: Database["public"]["Enums"]["invitation_type"]
          workspace_id: string | null
        }
        Insert: {
          accepted?: boolean
          created_at?: string
          id?: string
          invited_by: string
          invited_email: string
          type: Database["public"]["Enums"]["invitation_type"]
          workspace_id?: string | null
        }
        Update: {
          accepted?: boolean
          created_at?: string
          id?: string
          invited_by?: string
          invited_email?: string
          type?: Database["public"]["Enums"]["invitation_type"]
          workspace_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invitations_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_preferences: {
        Row: {
          alert_limite_tarjeta: boolean
          id: string
          presupuesto_excedido: boolean
          recordatorio_pago: boolean
          resumen_semanal: boolean
          updated_at: string
          user_id: string
          workspace_id: string
        }
        Insert: {
          alert_limite_tarjeta?: boolean
          id?: string
          presupuesto_excedido?: boolean
          recordatorio_pago?: boolean
          resumen_semanal?: boolean
          updated_at?: string
          user_id: string
          workspace_id: string
        }
        Update: {
          alert_limite_tarjeta?: boolean
          id?: string
          presupuesto_excedido?: boolean
          recordatorio_pago?: boolean
          resumen_semanal?: boolean
          updated_at?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notification_preferences_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      partial_payments: {
        Row: {
          created_at: string
          description: string
          due_date: string | null
          id: string
          paid_amount: number
          responsibility_center_id: string | null
          status: string
          total_amount: number
          updated_at: string
          workspace_id: string
        }
        Insert: {
          created_at?: string
          description: string
          due_date?: string | null
          id?: string
          paid_amount?: number
          responsibility_center_id?: string | null
          status?: string
          total_amount: number
          updated_at?: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          description?: string
          due_date?: string | null
          id?: string
          paid_amount?: number
          responsibility_center_id?: string | null
          status?: string
          total_amount?: number
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "partial_payments_responsibility_center_id_fkey"
            columns: ["responsibility_center_id"]
            isOneToOne: false
            referencedRelation: "financial_responsibility_centers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partial_payments_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_initials: string | null
          created_at: string
          full_name: string
          id: string
          updated_at: string
        }
        Insert: {
          avatar_initials?: string | null
          created_at?: string
          full_name: string
          id: string
          updated_at?: string
        }
        Update: {
          avatar_initials?: string | null
          created_at?: string
          full_name?: string
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      receipts: {
        Row: {
          created_at: string
          id: string
          storage_path: string
          transaction_id: string | null
          uploaded_by: string | null
          workspace_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          storage_path: string
          transaction_id?: string | null
          uploaded_by?: string | null
          workspace_id: string
        }
        Update: {
          created_at?: string
          id?: string
          storage_path?: string
          transaction_id?: string | null
          uploaded_by?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "receipts_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "receipts_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      recurring_commitments: {
        Row: {
          amount: number
          category_id: string | null
          created_at: string
          description: string
          due_day: number
          id: string
          is_active: boolean
          responsibility_center_id: string | null
          updated_at: string
          workspace_id: string
        }
        Insert: {
          amount: number
          category_id?: string | null
          created_at?: string
          description: string
          due_day: number
          id?: string
          is_active?: boolean
          responsibility_center_id?: string | null
          updated_at?: string
          workspace_id: string
        }
        Update: {
          amount?: number
          category_id?: string | null
          created_at?: string
          description?: string
          due_day?: number
          id?: string
          is_active?: boolean
          responsibility_center_id?: string | null
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "recurring_commitments_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recurring_commitments_responsibility_center_id_fkey"
            columns: ["responsibility_center_id"]
            isOneToOne: false
            referencedRelation: "financial_responsibility_centers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recurring_commitments_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      transactions: {
        Row: {
          account_id: string | null
          amount: number
          card_id: string | null
          category_id: string | null
          created_at: string
          created_by: string | null
          description: string
          id: string
          installment_purchase_id: string | null
          partial_payment_id: string | null
          responsibility_center_id: string | null
          transaction_date: string
          type: Database["public"]["Enums"]["transaction_type"]
          updated_at: string
          workspace_id: string
        }
        Insert: {
          account_id?: string | null
          amount: number
          card_id?: string | null
          category_id?: string | null
          created_at?: string
          created_by?: string | null
          description: string
          id?: string
          installment_purchase_id?: string | null
          partial_payment_id?: string | null
          responsibility_center_id?: string | null
          transaction_date: string
          type: Database["public"]["Enums"]["transaction_type"]
          updated_at?: string
          workspace_id: string
        }
        Update: {
          account_id?: string | null
          amount?: number
          card_id?: string | null
          category_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string
          id?: string
          installment_purchase_id?: string | null
          partial_payment_id?: string | null
          responsibility_center_id?: string | null
          transaction_date?: string
          type?: Database["public"]["Enums"]["transaction_type"]
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "transactions_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "account_balances"
            referencedColumns: ["account_id"]
          },
          {
            foreignKeyName: "transactions_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "card_balances"
            referencedColumns: ["card_id"]
          },
          {
            foreignKeyName: "transactions_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_installment_purchase_id_fkey"
            columns: ["installment_purchase_id"]
            isOneToOne: false
            referencedRelation: "installment_purchases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_partial_payment_id_fkey"
            columns: ["partial_payment_id"]
            isOneToOne: false
            referencedRelation: "partial_payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_responsibility_center_id_fkey"
            columns: ["responsibility_center_id"]
            isOneToOne: false
            referencedRelation: "financial_responsibility_centers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspace_members: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["workspace_role"]
          user_id: string
          workspace_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["workspace_role"]
          user_id: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["workspace_role"]
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workspace_members_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspaces: {
        Row: {
          base_currency: string
          created_at: string
          id: string
          name: string
          owner_id: string
          updated_at: string
        }
        Insert: {
          base_currency?: string
          created_at?: string
          id?: string
          name: string
          owner_id: string
          updated_at?: string
        }
        Update: {
          base_currency?: string
          created_at?: string
          id?: string
          name?: string
          owner_id?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      account_balances: {
        Row: {
          account_id: string | null
          current_balance: number | null
          workspace_id: string | null
        }
        Relationships: [
          {
            foreignKeyName: "accounts_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      card_balances: {
        Row: {
          card_id: string | null
          credit_limit: number | null
          current_balance: number | null
          workspace_id: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cards_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      account_type: "nomina" | "ahorro" | "efectivo" | "inversion"
      card_type: "credito" | "debito"
      invitation_type: "viewer" | "independent"
      responsibility_type:
        | "persona"
        | "empresa"
        | "cliente"
        | "proyecto"
        | "organizacion"
      transaction_type: "ingreso" | "egreso" | "pago_tarjeta"
      workspace_role: "owner" | "viewer"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
      account_type: ["nomina", "ahorro", "efectivo", "inversion"],
      card_type: ["credito", "debito"],
      invitation_type: ["viewer", "independent"],
      responsibility_type: [
        "persona",
        "empresa",
        "cliente",
        "proyecto",
        "organizacion",
      ],
      transaction_type: ["ingreso", "egreso", "pago_tarjeta"],
      workspace_role: ["owner", "viewer"],
    },
  },
} as const
