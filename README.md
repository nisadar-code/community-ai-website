# Community AI Website

Production-ready nonprofit website for Community AI, built with Next.js App Router, React, TypeScript, Tailwind CSS, Sanity CMS, ESLint, and Prettier.

## Pages

- Home
- About
- Events
- Blog
- Contact

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

The site works immediately with built-in sample content. When Sanity environment variables are configured, the site reads editable content from Sanity and falls back to the sample content if a document is missing.

## Sanity CMS

1. Create a Sanity project.
2. Add these values to `.env.local`:

```bash
NEXT_PUBLIC_SITE_URL=https://communityai.com
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2026-07-08
SANITY_API_WRITE_TOKEN=your-write-token
```

3. Seed starter content:

```bash
npm run seed
```

4. Run the Sanity Studio locally:

```bash
npm run sanity:dev
```

The public website intentionally exposes only the requested five pages. Sanity Studio runs separately through the Sanity CLI.

On macOS, the `sanity:dev` script runs Sanity with polling enabled to avoid local file-watcher limits.

Editable content includes homepage, about page, events page, blog page, events, blog posts, navigation, footer, and contact information.

## SEO

Implemented:

- Route metadata and canonical URLs
- Open Graph and Twitter Cards
- `sitemap.xml`
- `robots.txt`
- RSS feed at `/feed.xml`
- Organization schema
- Event schema
- Blog schema

## Accessibility and Performance

- Semantic HTML structure
- Skip link
- Keyboard-friendly navigation
- Accessible mobile menu labels
- WCAG AA-conscious color contrast
- Optimized `next/image` usage
- Minimal client JavaScript, limited to the mobile menu

## Deployment

Deploy directly to Vercel:

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Add the environment variables from `.env.example`.
4. Deploy.

Use `communityai.com` as the production domain in Vercel and keep `NEXT_PUBLIC_SITE_URL=https://communityai.com`.
