import { supabase } from '../lib/supabase';

export interface WebsiteContent {
  id: string;
  page_name: string;
  section_key: string;
  title: string | null;
  subtitle: string | null;
  content: string | null;
  image_url: string | null;
  button_text: string | null;
  button_url: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export async function getWebsiteContent(page_name?: string) {
  let query = supabase
    .from('website_content')
    .select('*')
    .order('page_name')
    .order('section_key');

  if (page_name) {
    query = query.eq('page_name', page_name);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data as WebsiteContent[];
}

export async function upsertWebsiteContent(payload: Partial<WebsiteContent> & { section_key: string, page_name: string }) {
  const { data, error } = await supabase
    .from('website_content')
    .upsert(payload, { onConflict: 'section_key' })
    .select()
    .single();

  if (error) throw error;
  return data as WebsiteContent;
}

export async function deleteWebsiteContent(id: string) {
  const { error } = await supabase
    .from('website_content')
    .delete()
    .eq('id', id);

  if (error) throw error;
}
