import { supabase } from '../lib/supabase';

export interface DashboardStats {
  products: { total: number; active: number };
  users: { total: number; admin: number };
  enquiries: {
    b2b: number;
    b2c: number;
    contact: number;
  };
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const [productsRes, activeProductsRes, usersRes, adminsRes, b2bRes, b2cRes, contactRes] = await Promise.all([
    supabase.from('products').select('*', { count: 'exact', head: true }),
    supabase.from('products').select('*', { count: 'exact', head: true }).eq('is_active', true),
    supabase.from('profiles').select('*', { count: 'exact', head: true }),
    supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'admin'),
    supabase.from('b2b_enquiries').select('*', { count: 'exact', head: true }),
    supabase.from('b2c_enquiries').select('*', { count: 'exact', head: true }),
    supabase.from('contact_messages').select('*', { count: 'exact', head: true })
  ]);

  if (productsRes.error) throw productsRes.error;
  if (usersRes.error) throw usersRes.error;
  if (b2bRes.error) throw b2bRes.error;
  if (b2cRes.error) throw b2cRes.error;
  if (contactRes.error) throw contactRes.error;

  return {
    products: {
      total: productsRes.count || 0,
      active: activeProductsRes.count || 0
    },
    users: {
      total: usersRes.count || 0,
      admin: adminsRes.count || 0
    },
    enquiries: {
      b2b: b2bRes.count || 0,
      b2c: b2cRes.count || 0,
      contact: contactRes.count || 0
    }
  };
}
