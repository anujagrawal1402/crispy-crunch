import { supabase } from '../lib/supabase';
import { DbProduct } from './products';

// --- B2B ENQUIRIES ---

export interface B2BEnquiry {
  id: string;
  full_name: string;
  company_name: string | null;
  email: string;
  phone: string;
  product_id: string | null;
  quantity_kg: number;
  additional_requirements: string | null;
  status: 'new' | 'contacted' | 'quoted' | 'converted' | 'closed';
  created_at: string;
  updated_at: string;
  products?: { name: string } | null;
}

export async function getB2BEnquiries() {
  const { data, error } = await supabase
    .from('b2b_enquiries')
    .select('*, products(name)')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as B2BEnquiry[];
}

export async function updateB2BStatus(id: string, status: B2BEnquiry['status']) {
  const { data, error } = await supabase
    .from('b2b_enquiries')
    .update({ status })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function submitB2BEnquiry(enquiry: {
  full_name: string;
  company_name?: string;
  email: string;
  phone: string;
  product_id?: string;
  quantity_kg: number;
  additional_requirements?: string;
}) {
  const { error } = await supabase
    .from('b2b_enquiries')
    .insert([enquiry]);
    
  if (error) throw error;
  return true;
}

// --- B2C ENQUIRIES ---

export interface B2CEnquiry {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  product_id: string | null;
  quantity_packs: number;
  message: string | null;
  status: 'new' | 'contacted' | 'converted' | 'closed';
  created_at: string;
  updated_at: string;
  products?: { name: string } | null;
}

export async function getB2CEnquiries() {
  const { data, error } = await supabase
    .from('b2c_enquiries')
    .select('*, products(name)')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as B2CEnquiry[];
}

export async function updateB2CStatus(id: string, status: B2CEnquiry['status']) {
  const { data, error } = await supabase
    .from('b2c_enquiries')
    .update({ status })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function submitB2CEnquiry(enquiry: {
  full_name: string;
  email: string;
  phone: string;
  product_id?: string;
  quantity_packs: number;
  message?: string;
}) {
  const { error } = await supabase
    .from('b2c_enquiries')
    .insert([enquiry]);
    
  if (error) throw error;
  return true;
}

// --- CONTACT MESSAGES ---

export interface ContactMessage {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'replied' | 'closed';
  created_at: string;
  updated_at: string;
}

export async function getContactMessages() {
  const { data, error } = await supabase
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as ContactMessage[];
}

export async function updateContactStatus(id: string, status: ContactMessage['status']) {
  const { data, error } = await supabase
    .from('contact_messages')
    .update({ status })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function submitContactMessage(message: {
  full_name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}) {
  const { error } = await supabase
    .from('contact_messages')
    .insert([message]);
    
  if (error) throw error;
  return true;
}
