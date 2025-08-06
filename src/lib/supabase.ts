import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          role: 'user' | 'admin';
          full_name: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          role?: 'user' | 'admin';
          full_name?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          role?: 'user' | 'admin';
          full_name?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      recipes: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          ingredients: string[];
          instructions: string[];
          cooking_time: number;
          servings: number;
          difficulty: 'easy' | 'medium' | 'hard';
          image_url: string | null;
          prompt: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          ingredients?: string[];
          instructions?: string[];
          cooking_time?: number;
          servings?: number;
          difficulty?: 'easy' | 'medium' | 'hard';
          image_url?: string | null;
          prompt?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          ingredients?: string[];
          instructions?: string[];
          cooking_time?: number;
          servings?: number;
          difficulty?: 'easy' | 'medium' | 'hard';
          image_url?: string | null;
          prompt?: string | null;
          created_at?: string;
        };
      };
      featured_recipes: {
        Row: {
          id: string;
          recipe_id: string;
          featured_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          recipe_id: string;
          featured_order?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          recipe_id?: string;
          featured_order?: number;
          created_at?: string;
        };
      };
      homepage_content: {
        Row: {
          id: string;
          section: string;
          title: string;
          content: string;
          image_url: string | null;
          updated_at: string;
        };
        Insert: {
          id?: string;
          section: string;
          title: string;
          content: string;
          image_url?: string | null;
          updated_at?: string;
        };
        Update: {
          id?: string;
          section?: string;
          title?: string;
          content?: string;
          image_url?: string | null;
          updated_at?: string;
        };
      };
    };
  };
};