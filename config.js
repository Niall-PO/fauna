// Fauna settings shared by the app and the daily library build.
// db: your Supabase project (Project Settings > API): URL and the anon public key.
// Leave blank to run without shared AI flags and animal requests.
var FAUNA_CONFIG = {
  db: { url: '', key: '' },
  banAt: 2
};
