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
      analytics_events: {
        Row: {
          created_at: string
          event_name: string
          id: string
          properties: Json | null
          session_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_name: string
          id?: string
          properties?: Json | null
          session_id?: string | null
        }
        Update: {
          created_at?: string
          event_name?: string
          id?: string
          properties?: Json | null
          session_id?: string | null
        }
        Relationships: []
      }
      contract_attestors: {
        Row: {
          added_at: string
          attestor_email: string
          attestor_name: string
          attestor_role: string | null
          contract_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          added_at?: string
          attestor_email: string
          attestor_name: string
          attestor_role?: string | null
          contract_id: string
          id?: string
          user_id: string
        }
        Update: {
          added_at?: string
          attestor_email?: string
          attestor_name?: string
          attestor_role?: string | null
          contract_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "contract_attestors_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_beneficiaries: {
        Row: {
          beneficiary_contact: string | null
          beneficiary_name: string
          contract_id: string
          created_at: string
          id: string
          notes: string | null
          share_pct: number
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          beneficiary_contact?: string | null
          beneficiary_name: string
          contract_id: string
          created_at?: string
          id?: string
          notes?: string | null
          share_pct: number
          user_id?: string | null
        }
        Update: {
          beneficiary_contact?: string | null
          beneficiary_name?: string
          contract_id?: string
          created_at?: string
          id?: string
          notes?: string | null
          share_pct?: number
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contract_beneficiaries_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      contracts: {
        Row: {
          attestation_required: boolean
          buyout_multiple: number | null
          contract_type: Database["public"]["Enums"]["contract_type"]
          counterparty_name: string
          counterparty_type: Database["public"]["Enums"]["counterparty_type"]
          created_at: string
          decay_cliff_date: string | null
          decay_floor_pct: number | null
          decay_model: Database["public"]["Enums"]["decay_model"]
          decay_rate_pct_per_year: number | null
          decay_started_at: string | null
          entitlement_description: string
          id: string
          name: string
          origin_contract_id: string | null
          reference: string | null
          revenue_cap_amount: number | null
          revenue_cap_currency: string | null
          stake_type: Database["public"]["Enums"]["stake_type"]
          trigger_description: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attestation_required?: boolean
          buyout_multiple?: number | null
          contract_type: Database["public"]["Enums"]["contract_type"]
          counterparty_name: string
          counterparty_type: Database["public"]["Enums"]["counterparty_type"]
          created_at?: string
          decay_cliff_date?: string | null
          decay_floor_pct?: number | null
          decay_model?: Database["public"]["Enums"]["decay_model"]
          decay_rate_pct_per_year?: number | null
          decay_started_at?: string | null
          entitlement_description: string
          id?: string
          name: string
          origin_contract_id?: string | null
          reference?: string | null
          revenue_cap_amount?: number | null
          revenue_cap_currency?: string | null
          stake_type: Database["public"]["Enums"]["stake_type"]
          trigger_description: string
          user_id: string
        }
        Update: {
          attestation_required?: boolean
          buyout_multiple?: number | null
          contract_type?: Database["public"]["Enums"]["contract_type"]
          counterparty_name?: string
          counterparty_type?: Database["public"]["Enums"]["counterparty_type"]
          created_at?: string
          decay_cliff_date?: string | null
          decay_floor_pct?: number | null
          decay_model?: Database["public"]["Enums"]["decay_model"]
          decay_rate_pct_per_year?: number | null
          decay_started_at?: string | null
          entitlement_description?: string
          id?: string
          name?: string
          origin_contract_id?: string | null
          reference?: string | null
          revenue_cap_amount?: number | null
          revenue_cap_currency?: string | null
          stake_type?: Database["public"]["Enums"]["stake_type"]
          trigger_description?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "contracts_origin_contract_id_fkey"
            columns: ["origin_contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      demo_requests: {
        Row: {
          alert_sent_at: string | null
          email: string
          id: string
          message: string | null
          name: string | null
          organisation: string | null
          source: string | null
          submitted_at: string
          use_case: string | null
        }
        ComputedFields: never
        Insert: {
          alert_sent_at?: string | null
          email: string
          id?: string
          message?: string | null
          name?: string | null
          organisation?: string | null
          source?: string | null
          submitted_at?: string
          use_case?: string | null
        }
        Update: {
          alert_sent_at?: string | null
          email?: string
          id?: string
          message?: string | null
          name?: string | null
          organisation?: string | null
          source?: string | null
          submitted_at?: string
          use_case?: string | null
        }
        Relationships: []
      }
      evidence: {
        Row: {
          anchor_id: string | null
          contract_id: string
          created_at: string
          description: string | null
          evidence_type: Database["public"]["Enums"]["evidence_type"]
          execution_id: string | null
          fingerprint: string
          id: string
          notes: string | null
          source_url: string | null
          timestamp_created: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          anchor_id?: string | null
          contract_id: string
          created_at?: string
          description?: string | null
          evidence_type: Database["public"]["Enums"]["evidence_type"]
          execution_id?: string | null
          fingerprint: string
          id?: string
          notes?: string | null
          source_url?: string | null
          timestamp_created?: string
          title: string
          user_id: string
        }
        Update: {
          anchor_id?: string | null
          contract_id?: string
          created_at?: string
          description?: string | null
          evidence_type?: Database["public"]["Enums"]["evidence_type"]
          execution_id?: string | null
          fingerprint?: string
          id?: string
          notes?: string | null
          source_url?: string | null
          timestamp_created?: string
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "evidence_anchor_id_fkey"
            columns: ["anchor_id"]
            isOneToOne: false
            referencedRelation: "evidence_anchors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evidence_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evidence_execution_id_fkey"
            columns: ["execution_id"]
            isOneToOne: false
            referencedRelation: "executions"
            referencedColumns: ["id"]
          },
        ]
      }
      evidence_anchors: {
        Row: {
          anchor_reference: string
          anchored_at: string
          batch_root_hash: string
          chain: string
          created_at: string
          id: string
        }
        ComputedFields: never
        Insert: {
          anchor_reference: string
          anchored_at?: string
          batch_root_hash: string
          chain?: string
          created_at?: string
          id?: string
        }
        Update: {
          anchor_reference?: string
          anchored_at?: string
          batch_root_hash?: string
          chain?: string
          created_at?: string
          id?: string
        }
        Relationships: []
      }
      evidence_sign_offs: {
        Row: {
          contract_id: string | null
          id: string
          mapping_id: string
          notes: string | null
          signed_at: string
          signer_role: Database["public"]["Enums"]["signer_role"]
          signer_user_id: string
        }
        ComputedFields: never
        Insert: {
          contract_id?: string | null
          id?: string
          mapping_id: string
          notes?: string | null
          signed_at?: string
          signer_role: Database["public"]["Enums"]["signer_role"]
          signer_user_id: string
        }
        Update: {
          contract_id?: string | null
          id?: string
          mapping_id?: string
          notes?: string | null
          signed_at?: string
          signer_role?: Database["public"]["Enums"]["signer_role"]
          signer_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "evidence_sign_offs_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      execution_attestations: {
        Row: {
          attestation_type: string
          attestor_email: string | null
          attestor_name: string
          contract_id: string
          document_fingerprint: string | null
          email_sent: boolean
          email_sent_at: string | null
          execution_id: string
          id: string
          last_nudged_at: string | null
          notes: string | null
          requested_at: string
          responded_at: string | null
          status: Database["public"]["Enums"]["attestation_status"]
          token: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attestation_type?: string
          attestor_email?: string | null
          attestor_name: string
          contract_id: string
          document_fingerprint?: string | null
          email_sent?: boolean
          email_sent_at?: string | null
          execution_id: string
          id?: string
          last_nudged_at?: string | null
          notes?: string | null
          requested_at?: string
          responded_at?: string | null
          status?: Database["public"]["Enums"]["attestation_status"]
          token?: string
          user_id: string
        }
        Update: {
          attestation_type?: string
          attestor_email?: string | null
          attestor_name?: string
          contract_id?: string
          document_fingerprint?: string | null
          email_sent?: boolean
          email_sent_at?: string | null
          execution_id?: string
          id?: string
          last_nudged_at?: string | null
          notes?: string | null
          requested_at?: string
          responded_at?: string | null
          status?: Database["public"]["Enums"]["attestation_status"]
          token?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "execution_attestations_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "execution_attestations_execution_id_fkey"
            columns: ["execution_id"]
            isOneToOne: false
            referencedRelation: "executions"
            referencedColumns: ["id"]
          },
        ]
      }
      executions: {
        Row: {
          confidence: string | null
          contract_id: string
          created_at: string
          currency: string
          evidence_ids: string[]
          execution_date: string
          expected_resolution: string | null
          id: string
          notes: string | null
          proof_pack: Json | null
          resolver_description: string | null
          settled_amount: number | null
          settlement_channel:
            | Database["public"]["Enums"]["settlement_channel"]
            | null
          settlement_reference: string | null
          status: Database["public"]["Enums"]["execution_status"]
          title: string
          trigger_met: boolean
          updated_at: string
          user_id: string
          work_description: string
        }
        ComputedFields: never
        Insert: {
          confidence?: string | null
          contract_id: string
          created_at?: string
          currency?: string
          evidence_ids?: string[]
          execution_date?: string
          expected_resolution?: string | null
          id?: string
          notes?: string | null
          proof_pack?: Json | null
          resolver_description?: string | null
          settled_amount?: number | null
          settlement_channel?:
            | Database["public"]["Enums"]["settlement_channel"]
            | null
          settlement_reference?: string | null
          status?: Database["public"]["Enums"]["execution_status"]
          title: string
          trigger_met?: boolean
          updated_at?: string
          user_id: string
          work_description: string
        }
        Update: {
          confidence?: string | null
          contract_id?: string
          created_at?: string
          currency?: string
          evidence_ids?: string[]
          execution_date?: string
          expected_resolution?: string | null
          id?: string
          notes?: string | null
          proof_pack?: Json | null
          resolver_description?: string | null
          settled_amount?: number | null
          settlement_channel?:
            | Database["public"]["Enums"]["settlement_channel"]
            | null
          settlement_reference?: string | null
          status?: Database["public"]["Enums"]["execution_status"]
          title?: string
          trigger_met?: boolean
          updated_at?: string
          user_id?: string
          work_description?: string
        }
        Relationships: [
          {
            foreignKeyName: "executions_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      invite_codes: {
        Row: {
          code: string
          created_at: string
          created_by: string | null
          email: string | null
          expires_at: string | null
          id: string
          max_uses: number
          note: string | null
          use_count: number
          used_at: string | null
          used_by: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          created_by?: string | null
          email?: string | null
          expires_at?: string | null
          id?: string
          max_uses?: number
          note?: string | null
          use_count?: number
          used_at?: string | null
          used_by?: string | null
        }
        Update: {
          code?: string
          created_at?: string
          created_by?: string | null
          email?: string | null
          expires_at?: string | null
          id?: string
          max_uses?: number
          note?: string | null
          use_count?: number
          used_at?: string | null
          used_by?: string | null
        }
        Relationships: []
      }
      nandi_access_codes: {
        Row: {
          active: boolean
          code: string
          created_at: string
          label: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          label?: string | null
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          label?: string | null
        }
        Relationships: []
      }
      nandi_access_log: {
        Row: {
          code_attempted: string | null
          created_at: string
          id: string
          success: boolean
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          code_attempted?: string | null
          created_at?: string
          id?: string
          success: boolean
          user_agent?: string | null
        }
        Update: {
          code_attempted?: string | null
          created_at?: string
          id?: string
          success?: boolean
          user_agent?: string | null
        }
        Relationships: []
      }
      nandi_audience_profiles: {
        Row: {
          description: string | null
          key: string
          label: string
          sort_order: number
          tagline: string | null
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          key: string
          label: string
          sort_order?: number
          tagline?: string | null
        }
        Update: {
          description?: string | null
          key?: string
          label?: string
          sort_order?: number
          tagline?: string | null
        }
        Relationships: []
      }
      nandi_contracts: {
        Row: {
          counterparty: string
          entitlement: string
          id: string
          status: string
          title: string
          trigger_desc: string
        }
        ComputedFields: never
        Insert: {
          counterparty: string
          entitlement: string
          id?: string
          status: string
          title: string
          trigger_desc: string
        }
        Update: {
          counterparty?: string
          entitlement?: string
          id?: string
          status?: string
          title?: string
          trigger_desc?: string
        }
        Relationships: []
      }
      nandi_contributions: {
        Row: {
          amount_ksh: number
          farmer_id: string | null
          id: string
          label: string
          occurred_on: string
          proof_note: string | null
          sort_order: number | null
          status: string
        }
        ComputedFields: never
        Insert: {
          amount_ksh: number
          farmer_id?: string | null
          id?: string
          label: string
          occurred_on: string
          proof_note?: string | null
          sort_order?: number | null
          status: string
        }
        Update: {
          amount_ksh?: number
          farmer_id?: string | null
          id?: string
          label?: string
          occurred_on?: string
          proof_note?: string | null
          sort_order?: number | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "nandi_contributions_farmer_id_fkey"
            columns: ["farmer_id"]
            isOneToOne: false
            referencedRelation: "nandi_farmers"
            referencedColumns: ["id"]
          },
        ]
      }
      nandi_cooperative_summary: {
        Row: {
          key: string
          member_count: number | null
          note: string | null
          seasons_active: number | null
          total_value_tracked_ksh: number | null
        }
        ComputedFields: never
        Insert: {
          key?: string
          member_count?: number | null
          note?: string | null
          seasons_active?: number | null
          total_value_tracked_ksh?: number | null
        }
        Update: {
          key?: string
          member_count?: number | null
          note?: string | null
          seasons_active?: number | null
          total_value_tracked_ksh?: number | null
        }
        Relationships: []
      }
      nandi_cooperatives: {
        Row: {
          county: string
          is_pilot: boolean
          key: string
          member_count: number | null
          name: string
          note: string | null
          sort_order: number
          traceability_pct: number | null
          value_tracked_ksh: number | null
        }
        ComputedFields: never
        Insert: {
          county?: string
          is_pilot?: boolean
          key: string
          member_count?: number | null
          name: string
          note?: string | null
          sort_order: number
          traceability_pct?: number | null
          value_tracked_ksh?: number | null
        }
        Update: {
          county?: string
          is_pilot?: boolean
          key?: string
          member_count?: number | null
          name?: string
          note?: string | null
          sort_order?: number
          traceability_pct?: number | null
          value_tracked_ksh?: number | null
        }
        Relationships: []
      }
      nandi_decay_schedule: {
        Row: {
          derivative_pct: number | null
          kaptumo_pool_pct: number | null
          status: string | null
          year: number
        }
        ComputedFields: never
        Insert: {
          derivative_pct?: number | null
          kaptumo_pool_pct?: number | null
          status?: string | null
          year: number
        }
        Update: {
          derivative_pct?: number | null
          kaptumo_pool_pct?: number | null
          status?: string | null
          year?: number
        }
        Relationships: []
      }
      nandi_evidence_triggers: {
        Row: {
          confidence: string
          evidence: string
          id: string
          sort_order: number | null
          source: string
          status: string
          trigger_name: string
          verification_method: string
        }
        ComputedFields: never
        Insert: {
          confidence: string
          evidence: string
          id?: string
          sort_order?: number | null
          source: string
          status: string
          trigger_name: string
          verification_method: string
        }
        Update: {
          confidence?: string
          evidence?: string
          id?: string
          sort_order?: number | null
          source?: string
          status?: string
          trigger_name?: string
          verification_method?: string
        }
        Relationships: []
      }
      nandi_farmers: {
        Row: {
          cooperative_key: string
          id: string
          initials: string
          name: string
          note: string | null
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          cooperative_key?: string
          id?: string
          initials: string
          name: string
          note?: string | null
          sort_order: number
        }
        Update: {
          cooperative_key?: string
          id?: string
          initials?: string
          name?: string
          note?: string | null
          sort_order?: number
        }
        Relationships: []
      }
      nandi_invites: {
        Row: {
          created_at: string
          created_by: string | null
          email: string
          id: string
          note: string | null
          revoked_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          email: string
          id?: string
          note?: string | null
          revoked_at?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          email?: string
          id?: string
          note?: string | null
          revoked_at?: string | null
        }
        Relationships: []
      }
      nandi_pricing_models: {
        Row: {
          audience_key: string
          basis: string | null
          indicative_rate: string
          model_type: string
          note: string | null
          payer: string
        }
        ComputedFields: never
        Insert: {
          audience_key: string
          basis?: string | null
          indicative_rate: string
          model_type: string
          note?: string | null
          payer: string
        }
        Update: {
          audience_key?: string
          basis?: string | null
          indicative_rate?: string
          model_type?: string
          note?: string | null
          payer?: string
        }
        Relationships: [
          {
            foreignKeyName: "nandi_pricing_models_audience_key_fkey"
            columns: ["audience_key"]
            isOneToOne: true
            referencedRelation: "nandi_audience_profiles"
            referencedColumns: ["key"]
          },
        ]
      }
      notifications: {
        Row: {
          contract_id: string | null
          created_at: string
          email_sent: boolean
          email_sent_at: string | null
          execution_id: string | null
          id: string
          message: string
          read: boolean
          type: Database["public"]["Enums"]["notification_type"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contract_id?: string | null
          created_at?: string
          email_sent?: boolean
          email_sent_at?: string | null
          execution_id?: string | null
          id?: string
          message: string
          read?: boolean
          type: Database["public"]["Enums"]["notification_type"]
          user_id: string
        }
        Update: {
          contract_id?: string | null
          created_at?: string
          email_sent?: boolean
          email_sent_at?: string | null
          execution_id?: string | null
          id?: string
          message?: string
          read?: boolean
          type?: Database["public"]["Enums"]["notification_type"]
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          anonymised: boolean
          contributor_id: string | null
          created_at: string
          deleted_at: string | null
          full_name: string | null
          id: string
          organisation: string | null
          passport_first_shared_at: string | null
          passport_visible: boolean
          professional_role: string | null
          profile_completed: boolean
          sector: Database["public"]["Enums"]["sector_type"] | null
          show_amounts: boolean
          show_contracts: boolean
          show_counterparties: boolean
          signer_role: Database["public"]["Enums"]["signer_role"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          anonymised?: boolean
          contributor_id?: string | null
          created_at?: string
          deleted_at?: string | null
          full_name?: string | null
          id: string
          organisation?: string | null
          passport_first_shared_at?: string | null
          passport_visible?: boolean
          professional_role?: string | null
          profile_completed?: boolean
          sector?: Database["public"]["Enums"]["sector_type"] | null
          show_amounts?: boolean
          show_contracts?: boolean
          show_counterparties?: boolean
          signer_role?: Database["public"]["Enums"]["signer_role"]
          updated_at?: string
        }
        Update: {
          anonymised?: boolean
          contributor_id?: string | null
          created_at?: string
          deleted_at?: string | null
          full_name?: string | null
          id?: string
          organisation?: string | null
          passport_first_shared_at?: string | null
          passport_visible?: boolean
          professional_role?: string | null
          profile_completed?: boolean
          sector?: Database["public"]["Enums"]["sector_type"] | null
          show_amounts?: boolean
          show_contracts?: boolean
          show_counterparties?: boolean
          signer_role?: Database["public"]["Enums"]["signer_role"]
          updated_at?: string
        }
        Relationships: []
      }
      reminder_audit_log: {
        Row: {
          contract_id: string | null
          created_at: string
          currency: string | null
          execution_date: string | null
          execution_id: string | null
          id: string
          notification_id: string | null
          outcome: string
          reason: string | null
          reminder_type: string
          run_id: string
          settled_amount: number | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          contract_id?: string | null
          created_at?: string
          currency?: string | null
          execution_date?: string | null
          execution_id?: string | null
          id?: string
          notification_id?: string | null
          outcome: string
          reason?: string | null
          reminder_type?: string
          run_id: string
          settled_amount?: number | null
          user_id?: string | null
        }
        Update: {
          contract_id?: string | null
          created_at?: string
          currency?: string | null
          execution_date?: string | null
          execution_id?: string | null
          id?: string
          notification_id?: string | null
          outcome?: string
          reason?: string | null
          reminder_type?: string
          run_id?: string
          settled_amount?: number | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reminder_audit_log_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reminder_audit_log_execution_id_fkey"
            columns: ["execution_id"]
            isOneToOne: false
            referencedRelation: "executions"
            referencedColumns: ["id"]
          },
        ]
      }
      trigger_events: {
        Row: {
          auth_failed: boolean
          id: string
          received_at: string
          source_ip: string | null
          trigger_id: string
          value: number | null
        }
        ComputedFields: never
        Insert: {
          auth_failed?: boolean
          id?: string
          received_at?: string
          source_ip?: string | null
          trigger_id: string
          value?: number | null
        }
        Update: {
          auth_failed?: boolean
          id?: string
          received_at?: string
          source_ip?: string | null
          trigger_id?: string
          value?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "trigger_events_trigger_id_fkey"
            columns: ["trigger_id"]
            isOneToOne: false
            referencedRelation: "triggers"
            referencedColumns: ["id"]
          },
        ]
      }
      triggers: {
        Row: {
          confidence: string | null
          contract_id: string
          created_at: string
          current_value: number
          direction: Database["public"]["Enums"]["trigger_direction"]
          id: string
          label: string
          last_updated: string | null
          notes: string | null
          source_type: Database["public"]["Enums"]["trigger_source"]
          threshold_value: number
          unit: string | null
          user_id: string
          webhook_secret: string | null
          webhook_url: string | null
        }
        ComputedFields: never
        Insert: {
          confidence?: string | null
          contract_id: string
          created_at?: string
          current_value?: number
          direction?: Database["public"]["Enums"]["trigger_direction"]
          id?: string
          label: string
          last_updated?: string | null
          notes?: string | null
          source_type?: Database["public"]["Enums"]["trigger_source"]
          threshold_value: number
          unit?: string | null
          user_id: string
          webhook_secret?: string | null
          webhook_url?: string | null
        }
        Update: {
          confidence?: string | null
          contract_id?: string
          created_at?: string
          current_value?: number
          direction?: Database["public"]["Enums"]["trigger_direction"]
          id?: string
          label?: string
          last_updated?: string | null
          notes?: string | null
          source_type?: Database["public"]["Enums"]["trigger_source"]
          threshold_value?: number
          unit?: string | null
          user_id?: string
          webhook_secret?: string | null
          webhook_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "triggers_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          granted_at: string
          granted_by: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          granted_at?: string
          granted_by?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          granted_at?: string
          granted_by?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      work_entries: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          hours: number | null
          id: string
          reference_url: string | null
          settled_amount: number | null
          settled_at: string | null
          status: string
          title: string
          updated_at: string
          user_id: string
          work_date: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          hours?: number | null
          id?: string
          reference_url?: string | null
          settled_amount?: number | null
          settled_at?: string | null
          status?: string
          title: string
          updated_at?: string
          user_id: string
          work_date?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          hours?: number | null
          id?: string
          reference_url?: string | null
          settled_amount?: number | null
          settled_at?: string | null
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
          work_date?: string
        }
        Relationships: []
      }
    }
    Views: {
      contributor_credit_signal: {
        Row: {
          distinct_contracts: number | null
          first_settlement_date: string | null
          most_recent_settlement_date: string | null
          settlements_count: number | null
          total_pending: number | null
          total_settled: number | null
          user_id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      admin_list_signer_roles: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      admin_set_signer_role: {
        Args: {
          p_role: Database["public"]["Enums"]["signer_role"]
          p_user_id: string
        }
        Returns: Json
      }
      complete_profile_with_contributor_id: {
        Args: {
          p_full_name: string
          p_organisation: string
          p_professional_role: string
          p_sector: Database["public"]["Enums"]["sector_type"]
        }
        Returns: Json
      }
      current_signer_role: {
        Args: Record<PropertyKey, never>
        Returns: Database["public"]["Enums"]["signer_role"]
      }
      current_user_has_redeemed_invite: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      effective_stake_pct: {
        Args: {
          p_as_of?: string
          p_base_stake_pct: number
          p_decay_cliff_date: string
          p_decay_floor_pct: number
          p_decay_model: Database["public"]["Enums"]["decay_model"]
          p_decay_rate_pct_per_year: number
          p_decay_started_at: string
        }
        Returns: number
      }
      get_admin_stats: { Args: Record<PropertyKey, never>; Returns: Json }
      get_admin_user_list: { Args: Record<PropertyKey, never>; Returns: Json }
      get_attestation_by_token: { Args: { p_token: string }; Returns: Json }
      get_public_passport: { Args: { p_contributor_id: string }; Returns: Json }
      get_reminder_job_runs: { Args: { p_limit?: number }; Returns: Json }
      has_nandi_access: { Args: { _user_id: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      redeem_invite_code: {
        Args: { p_code: string; p_user_id: string }
        Returns: boolean
      }
      soft_delete_account: { Args: Record<PropertyKey, never>; Returns: Json }
      submit_attestation: {
        Args: { p_decision: string; p_notes?: string; p_token: string }
        Returns: Json
      }
      validate_invite_code: {
        Args: { p_code: string; p_email: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "support" | "evidence_reviewer" | "evidence_approver"
      attestation_status: "Pending" | "Confirmed" | "Declined"
      contract_type: "Off-chain" | "On-chain reference"
      counterparty_type:
        | "Company"
        | "Cooperative"
        | "University"
        | "Platform"
        | "Individual"
        | "Government"
      decay_model: "None" | "Linear" | "Usage-based" | "Cliff"
      evidence_type:
        | "Document"
        | "Dataset"
        | "Code"
        | "Measurement"
        | "Training record"
        | "Patent filing"
        | "Batch record"
        | "Session file"
        | "Other"
        | "Auction result"
        | "Delivery record"
        | "Licence execution"
      execution_status:
        | "Pending"
        | "Attested"
        | "Settled"
        | "Intent logged"
        | "Declined"
      notification_type:
        | "trigger_met"
        | "execution_pending"
        | "settlement_due"
        | "attestation_requested"
        | "system"
        | "attestation_confirmed"
        | "attestation_declined"
        | "evidence_required"
      sector_type:
        | "Software"
        | "Pharma & Biotech"
        | "Agriculture"
        | "Manufacturing"
        | "Music & Publishing"
        | "Film & Television"
        | "AI & Data"
        | "College Athletics"
        | "Other"
      settlement_channel:
        | "Bank transfer"
        | "Stripe"
        | "Coinbase"
        | "USDC"
        | "Other"
        | "Not applicable"
        | "Mobile money"
      signer_role: "viewer" | "reviewer" | "approver"
      stake_type: "Financial" | "Attribution" | "Governance" | "Mixed"
      trigger_direction: "Above" | "Below"
      trigger_source: "Manual" | "Webhook" | "File import" | "Public index"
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
      app_role: ["admin", "support", "evidence_reviewer", "evidence_approver"],
      attestation_status: ["Pending", "Confirmed", "Declined"],
      contract_type: ["Off-chain", "On-chain reference"],
      counterparty_type: [
        "Company",
        "Cooperative",
        "University",
        "Platform",
        "Individual",
        "Government",
      ],
      decay_model: ["None", "Linear", "Usage-based", "Cliff"],
      evidence_type: [
        "Document",
        "Dataset",
        "Code",
        "Measurement",
        "Training record",
        "Patent filing",
        "Batch record",
        "Session file",
        "Other",
        "Auction result",
        "Delivery record",
        "Licence execution",
      ],
      execution_status: [
        "Pending",
        "Attested",
        "Settled",
        "Intent logged",
        "Declined",
      ],
      notification_type: [
        "trigger_met",
        "execution_pending",
        "settlement_due",
        "attestation_requested",
        "system",
        "attestation_confirmed",
        "attestation_declined",
        "evidence_required",
      ],
      sector_type: [
        "Software",
        "Pharma & Biotech",
        "Agriculture",
        "Manufacturing",
        "Music & Publishing",
        "Film & Television",
        "AI & Data",
        "College Athletics",
        "Other",
      ],
      settlement_channel: [
        "Bank transfer",
        "Stripe",
        "Coinbase",
        "USDC",
        "Other",
        "Not applicable",
        "Mobile money",
      ],
      signer_role: ["viewer", "reviewer", "approver"],
      stake_type: ["Financial", "Attribution", "Governance", "Mixed"],
      trigger_direction: ["Above", "Below"],
      trigger_source: ["Manual", "Webhook", "File import", "Public index"],
    },
  },
} as const
