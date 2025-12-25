import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://xxxx.supabase.co';
const supabaseKey = 'SERVICE_ROLE_KEY'; // หรือ anon key
export const supabase = createClient(supabaseUrl, supabaseKey);
