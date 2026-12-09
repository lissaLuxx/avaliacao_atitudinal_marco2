export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      students: {
        Row: {
          call_number: number;
          created_at: string;
          id: string;
          institutional_email: string;
          name: string;
          registration: string;
          status: string;
          turma_id: string;
          updated_at: string;
        };
        Insert: {
          call_number: number;
          created_at?: string;
          id?: string;
          institutional_email: string;
          name: string;
          registration: string;
          status?: string;
          turma_id: string;
          updated_at?: string;
        };
        Update: {
          call_number?: number;
          created_at?: string;
          id?: string;
          institutional_email?: string;
          name?: string;
          registration?: string;
          status?: string;
          turma_id?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};
