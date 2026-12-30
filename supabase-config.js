const SUPABASE_URL = "https://dbtujcnzwlytphhdfxyq.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_CuF4lY9kYMP9huCwZ5zuzA_nebTrOWu";

window.creselleSupabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
