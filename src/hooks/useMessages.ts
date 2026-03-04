import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import type { Message } from '../types/database';

export function useMessages(type?: 'contact' | 'quote') {
  return useQuery({
    queryKey: ['messages', type],
    queryFn: async () => {
      let query = supabase
        .from('messages')
        .select('*')
        .eq('archived', false)
        .order('created_at', { ascending: false });

      if (type) {
        query = query.eq('type', type);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as Message[];
    },
    refetchInterval: 30000, // Refresh toutes les 30 secondes
  });
}

export function useUnreadCount() {
  return useQuery({
    queryKey: ['messages', 'unread-count'],
    queryFn: async () => {
      const { count, error } = await supabase
        .from('messages')
        .select('*', { count: 'exact', head: true })
        .eq('read', false)
        .eq('archived', false);

      if (error) throw error;
      return count || 0;
    },
    refetchInterval: 30000,
  });
}

// Envoyer un message (public - formulaire contact/devis)
export function useSendMessage() {
  return useMutation({
    mutationFn: async (message: {
      name: string;
      email: string;
      phone?: string;
      company?: string;
      subject: string;
      message: string;
      type: 'contact' | 'quote';
    }) => {
      const { data, error } = await supabase
        .from('messages')
        .insert({
          name: message.name,
          email: message.email,
          phone: message.phone,
          company: message.company,
          subject: message.subject,
          message: message.message,
          type: message.type,
          read: false,
          archived: false,
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
  });
}

export function useMarkAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase
        .from('messages')
        .update({ read: true })
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages'] });
    },
  });
}

export function useArchiveMessage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase
        .from('messages')
        .update({ archived: true })
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages'] });
    },
  });
}

export function useDeleteMessage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase.from('messages').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages'] });
    },
  });
}