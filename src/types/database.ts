export interface Database {
  public: {
    Tables: {
      services: {
        Row: {
          id: number;
          title_fr: string;
          title_en: string;
          description_fr: string;
          description_en: string;
          icon: string;
          color: string;
          features: { fr: string[]; en: string[] } | null;
          is_active: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['services']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['services']['Insert']>;
      };
      projects: {
        Row: {
          id: number;
          title_fr: string;
          title_en: string;
          description_fr: string;
          description_en: string;
          client: string;
          category_fr: string;
          category_en: string;
          image: string | null;
          technologies: string[];
          year: number | null;
          featured: boolean;
          is_active: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['projects']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['projects']['Insert']>;
      };
      team_members: {
        Row: {
          id: number;
          name: string;
          role_fr: string;
          role_en: string;
          bio_fr: string | null;
          bio_en: string | null;
          avatar: string | null;
          email: string | null;
          linkedin: string | null;
          skills: string[];
          is_active: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['team_members']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['team_members']['Insert']>;
      };
      messages: {
        Row: {
          id: number;
          name: string;
          email: string;
          phone: string | null;
          company: string | null;
          subject: string;
          message: string;
          type: 'contact' | 'quote';
          read: boolean;
          archived: boolean;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['messages']['Row'], 'id' | 'created_at' | 'read' | 'archived'>;
        Update: Partial<Database['public']['Tables']['messages']['Insert']>;
      };
    };
  };
}

// Types simplifiés pour le frontend
export interface Service {
  id: number;
  title: { fr: string; en: string };
  description: { fr: string; en: string };
  icon: string;
  color: string;
  features?: { fr: string[]; en: string[] };
}

export interface Project {
  id: number;
  title: { fr: string; en: string };
  description: { fr: string; en: string };
  client: string;
  category: { fr: string; en: string };
  image: string | null;
  technologies: string[];
  year: number | null;
  featured: boolean;
}

export interface TeamMember {
  id: number;
  name: string;
  role: { fr: string; en: string };
  bio?: { fr: string; en: string };
  avatar: string | null;
  email: string | null;
  linkedin: string | null;
  skills: string[];
}

export interface Message {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  subject: string;
  message: string;
  type: 'contact' | 'quote';
  read: boolean;
  archived: boolean;
  created_at: string;
}