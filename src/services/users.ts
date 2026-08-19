import { supabase } from '../lib/supabase';

export interface UserProfile {
  id: string;
  full_name: string | null;
  email: string | null;
  phone: string | null;
  role: 'user' | 'admin';
  created_at: string;
  last_login_at: string | null;
}

export interface LoginActivity {
  id: string;
  user_id: string;
  login_method: string;
  ip_address?: string;
  user_agent: string | null;
  success: boolean;
  created_at: string;
}

export async function getUsers() {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as UserProfile[];
}

export async function getUserLoginActivity(userId: string) {
  const { data, error } = await supabase
    .from('login_activity')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(20);

  if (error) throw error;
  return data as LoginActivity[];
}

export async function promoteUserToAdmin(id: string) {
  const { data, error } = await supabase
    .from('profiles')
    .update({ role: 'admin' })
    .eq('id', id)
    .select()
    .single();
    
  if (error) throw error;
  return data;
}

export async function demoteUserFromAdmin(id: string) {
  const { data, error } = await supabase
    .from('profiles')
    .update({ role: 'user' })
    .eq('id', id)
    .select()
    .single();
    
  if (error) throw error;
  return data;
}
