# Frontend service layer

Page components currently read static portfolio content from `src/data/`. As API integration is introduced, keep transport and response mapping in this directory (for example, `portfolioService.js` and `mediaService.js`) so presentation components do not depend on Supabase or Google Drive APIs directly.

The future public frontend should request published content through the Cloudflare Worker API. Never put a Supabase service role key, Google OAuth client secret, refresh token, or other privileged credential in a `VITE_*` variable or public bundle. The Worker will own privileged provider access. No service modules or API credentials are implemented in Phase 1.
