import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import dotenv from 'dotenv';
dotenv.config();
const supabase = createClient(process.env.VITE_SUPABASE_URL, process.env.VITE_SUPABASE_ANON_KEY);
async function test() {
  const { data, error } = await supabase.rpc('promote_user_to_admin', { target_email: 'test@example.com' });
  console.log('rpc promote result:', error ? error.message : data);
  const { data: data2, error: error2 } = await supabase.rpc('demote_admin_to_user', { target_email: 'test@example.com' });
  console.log('rpc demote result:', error2 ? error2.message : data2);
}
test();
