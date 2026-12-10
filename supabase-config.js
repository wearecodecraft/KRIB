// KRIB Supabase client configuration
// Uses your project's public publishable key.
// Never put a service_role or secret key in browser-side HTML/JavaScript.

(() => {
  const SUPABASE_URL = "https://mkvrarkrmptuxvkvicfv.supabase.co";
  const SUPABASE_ANON_KEY = "sb_publishable_rvOQ7ayPrfRdk8IEXy0ouA_VKzgIRL0";

  window.kribSupabase = null;

  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    console.warn("KRIB: Supabase SDK did not load.");
    return;
  }

  if (!SUPABASE_ANON_KEY || SUPABASE_ANON_KEY.includes("PASTE_YOUR_")) {
    console.warn("KRIB: Add your public publishable key in supabase-config.js.");
    return;
  }

  window.kribSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
  );

  console.info("KRIB: Supabase client initialized.");
})();
