# Aden Moon Technology | Portfolio demo

This branch is a standalone visitor demo. Do not merge it into main as a replacement for the live app.

- Run `npm ci` and `npm run build`, then `npm run preview`. No environment variables or database are needed.
- The Arabic catalogue, product details, services, filters and cart use fictional catalogue items. The cart persists only in the visitor's browser.
- Checkout shows a simulation notice. Contact, real messages, admin access and Supabase are not available in the preview.
- Vercel rewrites deep links to the React entry point; crawler directives request no indexing. Use Vercel Authentication for restricted previews; noindex by itself is not access control.
