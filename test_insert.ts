import { createClient } from '@supabase/supabase-js';

const url = (process.env.VITE_SUPABASE_URL || '').replace(/\/rest\/v1\/?$/, '');
const key = process.env.VITE_SUPABASE_ANON_KEY || '';
const supabase = createClient(url, key);

async function test() {
  console.log("Testing insert WITH select()...");
  const res1 = await supabase.from('contact_messages').insert({
    full_name: 'Test',
    email: 'test@example.com',
    subject: 'Test Subject',
    message: 'Test Message'
  }).select();
  console.log("With select():", res1.error?.message || "Success");

  console.log("Testing insert WITHOUT select()...");
  const res2 = await supabase.from('contact_messages').insert({
    full_name: 'Test 2',
    email: 'test2@example.com',
    subject: 'Test Subject 2',
    message: 'Test Message 2'
  });
  console.log("Without select():", res2.error?.message || "Success");
}
test();
