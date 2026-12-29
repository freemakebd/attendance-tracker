// Supabase public client configuration (SAFE to expose in browser).
// Uses the modern Supabase publishable key (`sb_publishable_...`).
// NEVER put your `service_role` secret key here!
// Security is enforced by Supabase Auth + Row Level Security (`private.is_admin()`).

window.SUPABASE_CONFIG = {
  url: 'https://lymwfxubuuihvivlzakl.supabase.co',
  anonKey: 'sb_publishable_BFjQNd_5yJA0klOCNc2d7Q_9pLeB9uD'
};
