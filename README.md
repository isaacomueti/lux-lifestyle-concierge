# LUX Lifestyle Management: concierge website with a built-in CMS

A luxury concierge website for a UK and Nigeria lifestyle-management brand (bespoke interiors, private travel and lifestyle services). The client can edit every page from a private admin panel, with no developer needed. This build was designed and developed by [Isaac Omueti](https://isaacomueti.com) and never went live, so it is published here as a portfolio piece. Contact details in the code are placeholders.

![Desktop](docs/screenshot-desktop.png)

<img src="docs/screenshot-mobile.png" alt="Mobile" width="280">

## Features
- Editorial, image-led pages: Home, About, Collections, collection detail and Contact
- Full-screen hero slideshow, reveal-on-scroll images, a marquee, typewriter headlines and a testimonial carousel
- **Headless CMS on Supabase:** site copy, team members, collections and testimonials live in Postgres tables, and images live in Supabase Storage
- **Admin panel** (`/admin`) for editing content and uploading images
- Admin actions go through Supabase Edge Functions that use the service-role key on the server, so it never reaches the browser
- Row-level security: the public can only read content, and every write goes through the admin API
- Playwright and Vitest set up for testing

## Stack
React 18 · TypeScript · Vite · Tailwind CSS · shadcn/ui · React Router · TanStack Query · Supabase (Postgres, Storage, Edge Functions) · Vercel

## Run it locally
```sh
npm install
cp .env.example .env   # fill in your own Supabase project values
npm run dev
```
To use the CMS, run the SQL in `supabase/migrations/` on your Supabase project. Then deploy the functions in `supabase/functions/` and set `ADMIN_PASSWORD` and `SUPABASE_SERVICE_ROLE_KEY` as function secrets.

---
Built by **[Isaac Omueti](https://isaacomueti.com)**, a founding engineer and full-stack product engineer. Open to roles, contracts and MVP builds: [dev@isaacomueti.com](mailto:dev@isaacomueti.com)
