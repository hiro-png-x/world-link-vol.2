const SUPABASE_URL = "ここにProject URL";
const SUPABASE_KEY = "ここにPublishable key";

const supabaseClient = supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
