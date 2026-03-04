import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import type { Project } from '../types/database';

const transformProject = (row: any): Project => ({
  id: row.id,
  title: { fr: row.title_fr, en: row.title_en },
  description: { fr: row.description_fr, en: row.description_en },
  client: row.client,
  category: { fr: row.category_fr, en: row.category_en },
  image: row.image,
  technologies: row.technologies || [],
  year: row.year,
  featured: row.featured,
});

export function useProjects() {
  return useQuery({
    queryKey: ['projects'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('is_active', true)
        .order('year', { ascending: false })
        .order('sort_order', { ascending: true });

      if (error) throw error;
      return data.map(transformProject);
    },
    staleTime: 1000 * 60 * 5,
  });
}

export function useProjectsAdmin() {
  return useQuery({
    queryKey: ['projects', 'admin'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('sort_order', { ascending: true });

      if (error) throw error;
      return data;
    },
  });
}

export function useCreateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (project: {
      titleFr: string;
      titleEn: string;
      descriptionFr: string;
      descriptionEn: string;
      client: string;
      categoryFr: string;
      categoryEn: string;
      image?: string;
      technologies?: string[];
      year?: number;
      featured?: boolean;
    }) => {
      const { data, error } = await supabase
        .from('projects')
        .insert({
          title_fr: project.titleFr,
          title_en: project.titleEn,
          description_fr: project.descriptionFr,
          description_en: project.descriptionEn,
          client: project.client,
          category_fr: project.categoryFr,
          category_en: project.categoryEn,
          image: project.image,
          technologies: project.technologies || [],
          year: project.year,
          featured: project.featured || false,
          is_active: true,
          sort_order: 0,
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });
}

export function useUpdateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: number; [key: string]: any }) => {
      const updateData: any = { updated_at: new Date().toISOString() };
      
      if (updates.titleFr !== undefined) updateData.title_fr = updates.titleFr;
      if (updates.titleEn !== undefined) updateData.title_en = updates.titleEn;
      if (updates.descriptionFr !== undefined) updateData.description_fr = updates.descriptionFr;
      if (updates.descriptionEn !== undefined) updateData.description_en = updates.descriptionEn;
      if (updates.client !== undefined) updateData.client = updates.client;
      if (updates.categoryFr !== undefined) updateData.category_fr = updates.categoryFr;
      if (updates.categoryEn !== undefined) updateData.category_en = updates.categoryEn;
      if (updates.image !== undefined) updateData.image = updates.image;
      if (updates.technologies !== undefined) updateData.technologies = updates.technologies;
      if (updates.year !== undefined) updateData.year = updates.year;
      if (updates.featured !== undefined) updateData.featured = updates.featured;
      if (updates.isActive !== undefined) updateData.is_active = updates.isActive;

      const { data, error } = await supabase
        .from('projects')
        .update(updateData)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });
}

export function useDeleteProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase.from('projects').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });
}