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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      leads: {
        Row: {
          consentimento_ip: string | null
          consentimento_rgpd: boolean
          consentimento_timestamp: string | null
          created_at: string | null
          email: string
          estado: string | null
          finalidade: string | null
          id: string
          montante_pretendido: number | null
          nome: string
          notas: string | null
          observacoes: string | null
          origem: string | null
          parceiro_id: string | null
          prazo_meses: number | null
          produto_id: string | null
          telefone: string
          updated_at: string | null
        }
        Insert: {
          consentimento_ip?: string | null
          consentimento_rgpd?: boolean
          consentimento_timestamp?: string | null
          created_at?: string | null
          email: string
          estado?: string | null
          finalidade?: string | null
          id?: string
          montante_pretendido?: number | null
          nome: string
          notas?: string | null
          observacoes?: string | null
          origem?: string | null
          parceiro_id?: string | null
          prazo_meses?: number | null
          produto_id?: string | null
          telefone: string
          updated_at?: string | null
        }
        Update: {
          consentimento_ip?: string | null
          consentimento_rgpd?: boolean
          consentimento_timestamp?: string | null
          created_at?: string | null
          email?: string
          estado?: string | null
          finalidade?: string | null
          id?: string
          montante_pretendido?: number | null
          nome?: string
          notas?: string | null
          observacoes?: string | null
          origem?: string | null
          parceiro_id?: string | null
          prazo_meses?: number | null
          produto_id?: string | null
          telefone?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "leads_parceiro_id_fkey"
            columns: ["parceiro_id"]
            isOneToOne: false
            referencedRelation: "parceiros"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "produtos_credito"
            referencedColumns: ["id"]
          },
        ]
      }
      parceiros: {
        Row: {
          ativo: boolean | null
          contacto_comercial: string | null
          created_at: string | null
          id: string
          logo_url: string | null
          nif: string | null
          nome: string
          updated_at: string | null
          url_oficial: string | null
        }
        Insert: {
          ativo?: boolean | null
          contacto_comercial?: string | null
          created_at?: string | null
          id?: string
          logo_url?: string | null
          nif?: string | null
          nome: string
          updated_at?: string | null
          url_oficial?: string | null
        }
        Update: {
          ativo?: boolean | null
          contacto_comercial?: string | null
          created_at?: string | null
          id?: string
          logo_url?: string | null
          nif?: string | null
          nome?: string
          updated_at?: string | null
          url_oficial?: string | null
        }
        Relationships: []
      }
      produtos_credito: {
        Row: {
          ativo: boolean | null
          comissoes: Json | null
          created_at: string | null
          descricao_curta: string | null
          descricao_longa: string | null
          destaque: boolean | null
          documentos_exigidos: string[] | null
          elegibilidade: Json | null
          finalidade: string[] | null
          id: string
          montante_max: number
          montante_min: number
          mtic_representativo: number | null
          nome_comercial: string
          ordem: number | null
          parceiro_id: string
          prazo_max_meses: number
          prazo_min_meses: number
          slug: string
          taeg: number
          tags: string[] | null
          tan: number
          tempo_resposta: string | null
          updated_at: string | null
        }
        Insert: {
          ativo?: boolean | null
          comissoes?: Json | null
          created_at?: string | null
          descricao_curta?: string | null
          descricao_longa?: string | null
          destaque?: boolean | null
          documentos_exigidos?: string[] | null
          elegibilidade?: Json | null
          finalidade?: string[] | null
          id?: string
          montante_max: number
          montante_min: number
          mtic_representativo?: number | null
          nome_comercial: string
          ordem?: number | null
          parceiro_id: string
          prazo_max_meses: number
          prazo_min_meses: number
          slug: string
          taeg: number
          tags?: string[] | null
          tan: number
          tempo_resposta?: string | null
          updated_at?: string | null
        }
        Update: {
          ativo?: boolean | null
          comissoes?: Json | null
          created_at?: string | null
          descricao_curta?: string | null
          descricao_longa?: string | null
          destaque?: boolean | null
          documentos_exigidos?: string[] | null
          elegibilidade?: Json | null
          finalidade?: string[] | null
          id?: string
          montante_max?: number
          montante_min?: number
          mtic_representativo?: number | null
          nome_comercial?: string
          ordem?: number | null
          parceiro_id?: string
          prazo_max_meses?: number
          prazo_min_meses?: number
          slug?: string
          taeg?: number
          tags?: string[] | null
          tan?: number
          tempo_resposta?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "produtos_credito_parceiro_id_fkey"
            columns: ["parceiro_id"]
            isOneToOne: false
            referencedRelation: "parceiros"
            referencedColumns: ["id"]
          },
        ]
      }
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
    Enums: {},
  },
} as const
