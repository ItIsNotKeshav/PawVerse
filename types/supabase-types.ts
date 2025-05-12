export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          created_at: string
          email: string
          name: string | null
          avatar_url: string | null
          role: string | null
        }
        Insert: {
          id?: string
          created_at?: string
          email: string
          name?: string | null
          avatar_url?: string | null
          role?: string | null
        }
        Update: {
          id?: string
          created_at?: string
          email?: string
          name?: string | null
          avatar_url?: string | null
          role?: string | null
        }
      }
      animals: {
        Row: {
          id: number
          created_at: string
          name: string
          breed: string
          age: string
          location: string
          status: string
          health: string
          type: string
          description: string | null
          image: string | null
          user_id: string | null
        }
        Insert: {
          id?: number
          created_at?: string
          name: string
          breed: string
          age: string
          location: string
          status: string
          health: string
          type: string
          description?: string | null
          image?: string | null
          user_id?: string | null
        }
        Update: {
          id?: number
          created_at?: string
          name?: string
          breed?: string
          age?: string
          location?: string
          status?: string
          health?: string
          type?: string
          description?: string | null
          image?: string | null
          user_id?: string | null
        }
      }
      feeding_points: {
        Row: {
          id: number
          created_at: string
          name: string
          address: string
          time: string
          date: string
          volunteers: number
          max_volunteers: number
          animals: string
          coordinates_x: number
          coordinates_y: number
          user_id: string | null
        }
        Insert: {
          id?: number
          created_at?: string
          name: string
          address: string
          time: string
          date: string
          volunteers: number
          max_volunteers: number
          animals: string
          coordinates_x: number
          coordinates_y: number
          user_id?: string | null
        }
        Update: {
          id?: number
          created_at?: string
          name?: string
          address?: string
          time?: string
          date?: string
          volunteers?: number
          max_volunteers?: number
          animals?: string
          coordinates_x?: number
          coordinates_y?: number
          user_id?: string | null
        }
      }
      vets: {
        Row: {
          id: number
          created_at: string
          name: string
          clinic: string
          specialty: string
          address: string
          phone: string
          hours: string
          rating: number
          reviews: number
          emergency: boolean
          image: string | null
          user_id: string | null
        }
        Insert: {
          id?: number
          created_at?: string
          name: string
          clinic: string
          specialty: string
          address: string
          phone: string
          hours: string
          rating: number
          reviews: number
          emergency: boolean
          image?: string | null
          user_id?: string | null
        }
        Update: {
          id?: number
          created_at?: string
          name?: string
          clinic?: string
          specialty?: string
          address?: string
          phone?: string
          hours?: string
          rating?: number
          reviews?: number
          emergency?: boolean
          image?: string | null
          user_id?: string | null
        }
      }
      abuse_reports: {
        Row: {
          id: number
          created_at: string
          type: string
          location: string
          description: string
          status: string
          user_id: string | null
        }
        Insert: {
          id?: number
          created_at?: string
          type: string
          location: string
          description: string
          status?: string
          user_id?: string | null
        }
        Update: {
          id?: number
          created_at?: string
          type?: string
          location?: string
          description?: string
          status?: string
          user_id?: string | null
        }
      }
      campaigns: {
        Row: {
          id: number
          created_at: string
          name: string
          description: string
          start_date: string
          end_date: string
          goal: number
          raised: number
          volunteers: number
          status: string
          user_id: string | null
        }
        Insert: {
          id?: number
          created_at?: string
          name: string
          description: string
          start_date: string
          end_date: string
          goal: number
          raised: number
          volunteers: number
          status: string
          user_id?: string | null
        }
        Update: {
          id?: number
          created_at?: string
          name?: string
          description?: string
          start_date?: string
          end_date?: string
          goal?: number
          raised?: number
          volunteers?: number
          status?: string
          user_id?: string | null
        }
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
  }
}
