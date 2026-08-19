import { createClient } from '@supabase/supabase-js';

const supabase = createClient(process.env.VITE_SUPABASE_URL, process.env.VITE_SUPABASE_ANON_KEY);

async function check() {
  const { data, error } = await supabase.from('products').select('*');
  console.log("Products count:", data?.length);
  console.log("Products error:", error);
  if (data?.length > 0) {
    console.log("First product:", data[0]);
  }
}

check();
