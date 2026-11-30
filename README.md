# RedSwan Digital Real Estate (Next.js)

Next.js 16 (App Router) rebuild of redswan.io: same pages, copy, images, and styles, with the login/sign-up feature removed.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Layout

- `app/`: routes. Each `page.jsx` sets metadata and renders a component from `components/pages/`.
- `components/`: UI. `layout/` holds the header, footer, notice banner and About tabs; `ui/` holds shared primitives.
- `app/globals.css`: the site's original compiled stylesheet. Components use these class names plus inline styles.
- `data/api-snapshot.json`: snapshot of the public RedSwan API (news posts, announcements, properties) that `lib/api.js` reads on the server.
- `public/`: all images, logos, team photos, the hero video, and post and property media.

## Forms

The contact, submit-property, ecosystem partner and careers forms post to `app/api/intake/route.js`. That route validates and logs each submission; connect email, a CRM or a database there.

To turn on Cloudflare Turnstile, set the keys from `.env.example`.

## Differences from the live site

- No Log in / Sign up buttons, account menu, or onboarding, verify-email and reset-password routes.
- Property cards open the deal preview directly. "Unlock deal terms" and "Create account to view terms" go to `/schedule-call`. The home page "Create account" goes to `/contact`.
