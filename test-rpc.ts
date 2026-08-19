import { supabase } from './src/lib/supabase';
async function test() {
  const { data, error } = await supabase.rpc('promote_user_to_admin', { target_email: 'test@example.com' });
  console.log('rpc result:', error || data);
}
test();
