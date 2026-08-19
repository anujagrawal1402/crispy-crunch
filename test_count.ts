import { createClient } from '@supabase/supabase-js';
const url = (process.env.VITE_SUPABASE_URL || '').replace(/\/rest\/v1\/?$/, '');
const key = process.env.VITE_SUPABASE_ANON_KEY || '';
const supabase = createClient(url, key);

async function test() {
  const [products, activeProducts, users, admins, b2b, b2c, contact] = await Promise.all([
    supabase.from('products').select('*', { count: 'exact', head: true }),
    supabase.from('products').select('*', { count: 'exact', head: true }).eq('is_active', true),
    supabase.from('profiles').select('*', { count: 'exact', head: true }),
    supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'admin'),
    supabase.from('b2b_enquiries').select('*', { count: 'exact', head: true }),
    supabase.from('b2c_enquiries').select('*', { count: 'exact', head: true }),
    supabase.from('contact_messages').select('*', { count: 'exact', head: true })
  ]);
  console.log("Products:", products.count);
  console.log("Active Products:", activeProducts.count);
  console.log("Users:", users.count);
  console.log("Admins:", admins.count);
  console.log("B2B:", b2b.count);
  console.log("B2C:", b2c.count);
  console.log("Contact:", contact.count);
}
test();
