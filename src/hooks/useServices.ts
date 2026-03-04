import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import type { Service } from '../types/database';

// Transformer les données de Supabase vers le format frontend
const transformService = (row: any): Service => ({
  id: row.id,
  title: { fr: row.title_fr, en: row.title_en },
  description: { fr: row.description_fr, en: row.description_en },
  icon: row.icon,
  color: row.color,
  features: row.features,
});

// GET tous les services (public - actifs uniquement)
export function useServices() {
  return useQuery({
    queryKey: ['services'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true });

      if (error) throw error;
      return data.map(transformService);
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

// GET tous les services (admin - tous)
export function useServicesAdmin() {
  return useQuery({
    queryKey: ['services', 'admin'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .order('sort_order', { ascending: true });

      if (error) throw error;
      return data;
    },
  });
}

// CREATE service
export function useCreateService() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (service: {
      titleFr: string;
      titleEn: string;
      descriptionFr: string;
      descriptionEn: string;
      icon?: string;
      color?: string;
      features?: { fr: string[]; en: string[] };
    }) => {
      const { data, error } = await supabase
        .from('services')
        .insert({
          title_fr: service.titleFr,
          title_en: service.titleEn,
          description_fr: service.descriptionFr,
          description_en: service.descriptionEn,
          icon: service.icon || 'Globe',
          color: service.color || 'blue',
          features: service.features,
          is_active: true,
          sort_order: 0,
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['services'] });
    },
  });
}

// UPDATE service
export function useUpdateService() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: number; [key: string]: any }) => {
      const updateData: any = {};
      
      if (updates.titleFr !== undefined) updateData.title_fr = updates.titleFr;
      if (updates.titleEn !== undefined) updateData.title_en = updates.titleEn;
      if (updates.descriptionFr !== undefined) updateData.description_fr = updates.descriptionFr;
      if (updates.descriptionEn !== undefined) updateData.description_en = updates.descriptionEn;
      if (updates.icon !== undefined) updateData.icon = updates.icon;
      if (updates.color !== undefined) updateData.color = updates.color;
      if (updates.features !== undefined) updateData.features = updates.features;
      if (updates.isActive !== undefined) updateData.is_active = updates.isActive;
      if (updates.sortOrder !== undefined) updateData.sort_order = updates.sortOrder;
      
      updateData.updated_at = new Date().toISOString();

      const { data, error } = await supabase
        .from('services')
        .update(updateData)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['services'] });
    },
  });
}

// DELETE service
export function useDeleteService() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase
        .from('services')
        .delete()
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['services'] });
    },
  });
}