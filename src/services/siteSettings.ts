import { supabase } from '../lib/supabase';

export interface SiteSettings {
  id: string;
  brand_name: string;
  company_name: string;
  tagline: string | null;
  email: string | null;
  phone: string | null;
  whatsapp_number: string | null;
  address: string | null;
  logo_url: string | null;
  favicon_url: string | null;
  hero_image_url: string | null;
  created_at: string;
  updated_at: string;
}

export async function getSiteSettings() {
  const { data, error } = await supabase
    .from('site_settings')
    .select('*')
    .single();
    
  if (error && error.code !== 'PGRST116') {
    throw error;
  }
  
  return data as SiteSettings | null;
}

export async function updateSiteSettings(id: string, updates: Partial<SiteSettings>) {
  const { data, error } = await supabase
    .from('site_settings')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data as SiteSettings;
}

export async function createSiteSettings(settings: Partial<SiteSettings>) {
  const { data, error } = await supabase
    .from('site_settings')
    .insert([settings])
    .select()
    .single();

  if (error) throw error;
  return data as SiteSettings;
}
