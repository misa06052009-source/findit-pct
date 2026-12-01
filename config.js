// Public runtime configuration. Only PUBLIC values belong here (the anon key is designed to be public;
// Row Level Security protects the data). Leave both empty to run FINDIT in clearly-labelled demo mode.
window.FINDIT_CONFIG = {
  supabaseUrl: '',
  supabaseAnonKey: '',
  // Public VAPID key for push notifications (optional; the private key stays in Supabase secrets).
  vapidPublicKey: '',
  // Set to true after enabling the Google provider in Supabase Auth (see docs/SETUP.md, mục Google).
  googleSignIn: false,
};
