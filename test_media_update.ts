import { createClient } from '@supabase/supabase-js';
const url = (process.env.VITE_SUPABASE_URL || '').replace(/\/rest\/v1\/?$/, '');
const key = process.env.VITE_SUPABASE_ANON_KEY || '';
const supabase = createClient(url, key);

async function test() {
  const { data: prod } = await supabase.from('products').select('*').limit(1).single();
  console.log("Before:", prod.main_image, prod.gallery);

  const { data: res, error } = await supabase.from('products').update({
    gallery: ['https://example.com/1.jpg', 'https://example.com/2.jpg']
  }).eq('id', prod.id).select().single();

  console.log("After update error:", error?.message);
  console.log("After update:", res?.gallery);
}
test();
