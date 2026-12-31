# Yerson Borda - Portfolio

Personal portfolio and blog built with Next.js, Tailwind CSS and Sanity.

## Run locally

```bash
bun install
bun run dev
```

Create `.env.local` first:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID="your_project_id"
NEXT_PUBLIC_SANITY_DATASET="production"
NEXT_PUBLIC_SANITY_API_VERSION="2026-09-15"
SANITY_WEBHOOK_SECRET="your_webhook_secret"
RESEND_API_KEY="your_resend_api_key"
```

The site runs at http://localhost:3000 and the Sanity Studio at http://localhost:3000/studio.

## Credits

Based on [An](https://github.com/aarabii/An) by Aarab Nishchal, released under the MIT License.
