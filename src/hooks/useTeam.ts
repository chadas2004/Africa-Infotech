import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import type { TeamMember } from '../types/database';

const transformMember = (row: any): TeamMember => ({
  id: row.id,
  name: row.name,
  role: { fr: row.role_fr, en: row.role_en },
  bio: row.bio_fr || row.bio_en ? { fr: row.bio_fr || '', en: row.bio_en || '' } : undefined,
  avatar: row.avatar,
  email: row.email,
  linkedin: row.linkedin,
  skills: row.skills || [],
});

export function useTeam() {
  return useQuery({
    queryKey: ['team'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('team_members')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true });

      if (error) throw error;
      return data.map(transformMember);
    },
    staleTime: 1000 * 60 * 5,
  });
}

export function useTeamAdmin() {
  return useQuery({
    queryKey: ['team', 'admin'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('team_members')
        .select('*')
        .order('sort_order', { ascending: true });

      if (error) throw error;
      return data;
    },
  });
}

export function useCreateMember() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (member: {
      name: string;
      roleFr: string;
      roleEn: string;
      bioFr?: string;
      bioEn?: string;
      avatar?: string;
      email?: string;
      linkedin?: string;
      skills?: string[];
    }) => {
      const { data, error } = await supabase
        .from('team_members')
        .insert({
          name: member.name,
          role_fr: member.roleFr,
          role_en: member.roleEn,
          bio_fr: member.bioFr,
          bio_en: member.bioEn,
          avatar: member.avatar,
          email: member.email,
          linkedin: member.linkedin,
          skills: member.skills || [],
          is_active: true,
          sort_order: 0,
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['team'] });
    },
  });
}

export function useUpdateMember() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: number; [key: string]: any }) => {
      const updateData: any = { updated_at: new Date().toISOString() };
      
      if (updates.name !== undefined) updateData.name = updates.name;
      if (updates.roleFr !== undefined) updateData.role_fr = updates.roleFr;
      if (updates.roleEn !== undefined) updateData.role_en = updates.roleEn;
      if (updates.bioFr !== undefined) updateData.bio_fr = updates.bioFr;
      if (updates.bioEn !== undefined) updateData.bio_en = updates.bioEn;
      if (updates.avatar !== undefined) updateData.avatar = updates.avatar;
      if (updates.email !== undefined) updateData.email = updates.email;
      if (updates.linkedin !== undefined) updateData.linkedin = updates.linkedin;
      if (updates.skills !== undefined) updateData.skills = updates.skills;
      if (updates.isActive !== undefined) updateData.is_active = updates.isActive;

      const { data, error } = await supabase
        .from('team_members')
        .update(updateData)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['team'] });
    },
  });
}

export function useDeleteMember() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase.from('team_members').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['team'] });
    },
  });
}